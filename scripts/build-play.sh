#!/usr/bin/env bash
set -euo pipefail

# Cloudflare Workers Static Assets hard ceiling per individual file (25 MiB).
MAX_ASSET_BYTES=26214400

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MF_WEB_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
MF_ANDROID_WEB_DIR="${MF_ANDROID_WEB_DIR:-$(cd "${MF_WEB_DIR}/../mf-android-web" 2>/dev/null && pwd || true)}"
TEMPLATE_PATH="${SCRIPT_DIR}/play-index.template.html"
SHELL_JS_PATH="${SCRIPT_DIR}/play-shell.js"
MANIFEST_PATH="${SCRIPT_DIR}/play-manifest.webmanifest"
FAVICON_SVG_PATH="${MF_WEB_DIR}/public/favicon.svg"
FONT_CACHE_DIR="${MF_WEB_DIR}/.cache/play-fonts"
TARGET_DIR="${MF_WEB_DIR}/public/play"

if [[ -z "${MF_ANDROID_WEB_DIR}" || ! -x "${MF_ANDROID_WEB_DIR}/gradlew" ]]; then
  echo "Error: Could not find gradlew in MF_ANDROID_WEB_DIR (${MF_ANDROID_WEB_DIR:-unset})." >&2
  echo "Set MF_ANDROID_WEB_DIR=/path/to/mf-android-web and re-run." >&2
  exit 1
fi

if [[ ! -f "${TEMPLATE_PATH}" || ! -f "${SHELL_JS_PATH}" || ! -f "${MANIFEST_PATH}" ]]; then
  echo "Error: Missing play shell template assets in ${SCRIPT_DIR}" >&2
  exit 1
fi

if ! command -v rsvg-convert >/dev/null 2>&1; then
  echo "Error: rsvg-convert is required to render PWA PNG icons from ${FAVICON_SVG_PATH}" >&2
  exit 1
fi

echo "==> Building Mellifluous Web production WasmGC bundle..."
(
  cd "${MF_ANDROID_WEB_DIR}"
  ./gradlew :web:wasmJsBrowserDistribution --no-configuration-cache --console=plain
)

DIST_DIR="${MF_ANDROID_WEB_DIR}/web/build/dist/wasmJs/productionExecutable"
if [[ ! -d "${DIST_DIR}" ]]; then
  echo "Error: Expected production output directory not found: ${DIST_DIR}" >&2
  exit 1
fi

if [[ ! -f "${DIST_DIR}/mellifluous-web.js" ]]; then
  echo "Error: Missing mellifluous-web.js in ${DIST_DIR}" >&2
  exit 1
fi

STAGE_DIR="$(mktemp -d "${MF_WEB_DIR}/public/.play-stage.XXXXXX")"
chmod 755 "${STAGE_DIR}"
BACKUP_DIR=""
cleanup() {
  if [[ -n "${STAGE_DIR}" && -d "${STAGE_DIR}" ]]; then
    rm -rf "${STAGE_DIR}"
  fi
}
trap cleanup EXIT

echo "==> Staging production assets..."
while IFS= read -r -d '' entry; do
  base="$(basename "${entry}")"
  case "${base}" in
    _headers|_redirects|index.html|*.map)
      continue
      ;;
  esac
  cp -a "${entry}" "${STAGE_DIR}/${base}"
done < <(find "${DIST_DIR}" -mindepth 1 -maxdepth 1 -print0)

echo "==> Staging PWA shell, manifest, and PNG icons..."
cp -p "${SHELL_JS_PATH}" "${STAGE_DIR}/play-shell.js"
cp -p "${MANIFEST_PATH}" "${STAGE_DIR}/manifest.webmanifest"
rsvg-convert -w 192 -h 192 "${FAVICON_SVG_PATH}" -o "${STAGE_DIR}/icon-192.png"
rsvg-convert -w 512 -h 512 "${FAVICON_SVG_PATH}" -o "${STAGE_DIR}/icon-512.png"

echo "==> Staging on-demand fallback fonts (CJK + international scripts)..."
mkdir -p "${FONT_CACHE_DIR}" "${STAGE_DIR}/fonts"

verify_sfnt_file() {
  local path="$1"
  local magic
  magic="$(od -An -tx1 -N4 "${path}" | tr -d ' \n')"
  case "${magic}" in
    00010000|4f54544f|74727565|74746366) return 0 ;;
    *) return 1 ;;
  esac
}

verify_sha256() {
  local path="$1"
  local expected="$2"
  if [[ -z "${expected}" ]]; then
    return 0
  fi
  local actual
  if command -v sha256sum >/dev/null 2>&1; then
    actual="$(sha256sum "${path}" | awk '{print $1}')"
  elif command -v shasum >/dev/null 2>&1; then
    actual="$(shasum -a 256 "${path}" | awk '{print $1}')"
  else
    echo "Error: sha256sum or shasum is required to verify ${path}" >&2
    return 1
  fi
  [[ "${actual}" == "${expected}" ]]
}

stage_cached_font() {
  local out_name="$1"
  local local_src="$2"
  local remote_url="$3"
  local expected_sha256="${4:-}"
  local cached="${FONT_CACHE_DIR}/${out_name}"

  if [[ ! -s "${cached}" ]] || ! verify_sfnt_file "${cached}" || ! verify_sha256 "${cached}" "${expected_sha256}"; then
    if [[ -n "${local_src}" && -f "${local_src}" ]] && verify_sfnt_file "${local_src}"; then
      cp -p "${local_src}" "${cached}"
    else
      echo "    Downloading ${out_name}..."
      local tmp="${cached}.tmp.$$"
      curl -fsSL --retry 3 --retry-delay 2 "${remote_url}" -o "${tmp}"
      if ! verify_sfnt_file "${tmp}"; then
        rm -f "${tmp}"
        echo "Error: Downloaded ${out_name} failed OpenType/TrueType header check." >&2
        exit 1
      fi
      if ! verify_sha256 "${tmp}" "${expected_sha256}"; then
        rm -f "${tmp}"
        echo "Error: Downloaded ${out_name} failed SHA-256 integrity check." >&2
        exit 1
      fi
      mv "${tmp}" "${cached}"
    fi
  fi
  cp -p "${cached}" "${STAGE_DIR}/fonts/${out_name}"
}

NOTO_CJK_BASE="https://raw.githubusercontent.com/notofonts/noto-cjk/main/Sans/SubsetOTF"
NOTO_LATIN_BASE="https://raw.githubusercontent.com/notofonts/latin-greek-cyrillic/main/fonts/NotoSans/hinted/ttf"
stage_cached_font "noto-sans-ext.ttf" "/usr/share/fonts/noto/NotoSans-Regular.ttf" "${NOTO_LATIN_BASE}/NotoSans-Regular.ttf" ""
stage_cached_font "noto-sans-jp.otf" "" "${NOTO_CJK_BASE}/JP/NotoSansJP-Regular.otf" "dff723ba59d57d136764a04b9b2d03205544f7cd785a711442d6d2d085ac5073"
stage_cached_font "noto-sans-kr.otf" "" "${NOTO_CJK_BASE}/KR/NotoSansKR-Regular.otf" "69975a0ac8472717870aefeab0a4d52739308d90856b9955313b2ad5e0148d68"
stage_cached_font "noto-sans-sc.otf" "" "${NOTO_CJK_BASE}/SC/NotoSansSC-Regular.otf" "faa6c9df652116dde789d351359f3d7e5d2285a2b2a1f04a2d7244df706d5ea9"
stage_cached_font "noto-sans-arabic.ttf" "/usr/share/fonts/noto/NotoSansArabic-Regular.ttf" "https://raw.githubusercontent.com/notofonts/arabic/main/fonts/NotoSansArabic/hinted/ttf/NotoSansArabic-Regular.ttf" ""
stage_cached_font "noto-sans-thai.ttf" "/usr/share/fonts/noto/NotoSansThai-Regular.ttf" "https://raw.githubusercontent.com/notofonts/thai/main/fonts/NotoSansThai/hinted/ttf/NotoSansThai-Regular.ttf" ""
stage_cached_font "noto-sans-devanagari.ttf" "/usr/share/fonts/noto/NotoSansDevanagari-Regular.ttf" "https://raw.githubusercontent.com/notofonts/devanagari/main/fonts/NotoSansDevanagari/hinted/ttf/NotoSansDevanagari-Regular.ttf" ""

echo "==> Verifying Cloudflare Workers 25 MiB per-file limit..."
OVERSIZED=0
WASM_COUNT=0
while IFS= read -r -d '' staged_file; do
  size_bytes="$(stat -c '%s' "${staged_file}")"
  size_mib="$(awk -v b="${size_bytes}" 'BEGIN { printf "%.2f", b / (1024 * 1024) }')"
  rel_path="${staged_file#"${STAGE_DIR}/"}"
  printf "    %-40s %8s MiB (%d bytes)\n" "${rel_path}" "${size_mib}" "${size_bytes}"
  if [[ "${rel_path}" == *.wasm ]]; then
    WASM_COUNT=$((WASM_COUNT + 1))
  fi
  if (( size_bytes > MAX_ASSET_BYTES )); then
    echo "Error: ${rel_path} (${size_mib} MiB) exceeds Cloudflare Workers 25 MiB per-file limit (${MAX_ASSET_BYTES} bytes)." >&2
    OVERSIZED=1
  fi
done < <(find "${STAGE_DIR}" -type f -print0 | sort -z)

if (( WASM_COUNT == 0 )); then
  echo "Error: No .wasm binaries found in ${DIST_DIR}" >&2
  exit 1
fi

if (( OVERSIZED != 0 )); then
  echo "Aborting before replacing ${TARGET_DIR} so existing play bundle stays intact." >&2
  exit 1
fi

BASE_VERSION="2.2-web"
BUILD_CONFIG_PATH="${MF_ANDROID_WEB_DIR}/web/src/wasmJsMain/kotlin/com/mellifluous/BuildConfig.kt"
if [[ -f "${BUILD_CONFIG_PATH}" ]]; then
  EXTRACTED_VER="$(sed -n 's/.*VERSION_NAME: String = "\([^"]*\)".*/\1/p' "${BUILD_CONFIG_PATH}" | head -n 1)"
  if [[ -n "${EXTRACTED_VER}" ]]; then
    BASE_VERSION="${EXTRACTED_VER}"
  fi
fi
GIT_SHORT_SHA="$(git -C "${MF_ANDROID_WEB_DIR}" rev-parse --short=7 HEAD 2>/dev/null || echo "local")"
BUILD_STAMP="$(date -u +%Y%m%d.%H%M%S)"
PLAY_VERSION="${PLAY_VERSION_OVERRIDE:-${BASE_VERSION}+${BUILD_STAMP}.${GIT_SHORT_SHA}}"

echo "==> Generating ${TARGET_DIR}/index.html and version.json (${PLAY_VERSION})..."
bun -e '
  import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
  import { join } from "node:path";

  const stageDir = process.argv[1];
  const templatePath = process.argv[2];
  const playVersion = process.argv[3];
  const sizes = {};
  for (const name of readdirSync(stageDir).sort()) {
    if (name.endsWith(".wasm")) {
      sizes[name] = statSync(join(stageDir, name)).size;
    }
  }
  const escapeHtml = (value) =>
    value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll("\"", "&quot;")
      .replaceAll("\x27", "&#39;");
  const safeJson = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
  const template = readFileSync(templatePath, "utf8");
  const required = [
    "__PLAY_WASM_SIZES_JSON__",
    "__PLAY_VERSION_HTML__",
    "__PLAY_VERSION_JSON__",
    "__PLAY_VERSION_URL__",
  ];
  for (const placeholder of required) {
    if (!template.includes(placeholder)) {
      throw new Error(`Template missing required placeholder: ${placeholder}`);
    }
  }
  const html = template
    .replaceAll("__PLAY_WASM_SIZES_JSON__", safeJson(sizes))
    .replaceAll("__PLAY_VERSION_HTML__", escapeHtml(playVersion))
    .replaceAll("__PLAY_VERSION_JSON__", safeJson(playVersion))
    .replaceAll("__PLAY_VERSION_URL__", encodeURIComponent(playVersion));
  writeFileSync(join(stageDir, "index.html"), html, "utf8");
  writeFileSync(
    join(stageDir, "version.json"),
    JSON.stringify({ version: playVersion, builtAt: new Date().toISOString(), wasmSizes: sizes }, null, 2) + "\n",
    "utf8",
  );
' "${STAGE_DIR}" "${TEMPLATE_PATH}" "${PLAY_VERSION}"

if [[ -d "${TARGET_DIR}" ]]; then
  BACKUP_DIR="${MF_WEB_DIR}/public/.play-backup.$$"
  mv "${TARGET_DIR}" "${BACKUP_DIR}"
fi

if mv "${STAGE_DIR}" "${TARGET_DIR}"; then
  STAGE_DIR=""
  if [[ -n "${BACKUP_DIR}" && -d "${BACKUP_DIR}" ]]; then
    rm -rf "${BACKUP_DIR}"
  fi
else
  if [[ -n "${BACKUP_DIR}" && -d "${BACKUP_DIR}" ]]; then
    mv "${BACKUP_DIR}" "${TARGET_DIR}"
  fi
  echo "Error: Failed to swap staged play bundle into ${TARGET_DIR}" >&2
  exit 1
fi

echo "==> Mellifluous Web staged cleanly at ${TARGET_DIR}"
