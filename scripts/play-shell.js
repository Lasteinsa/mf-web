(function () {
    "use strict";

    var PLAY_VERSION = typeof window.__MF_PLAY_VERSION__ === "string" ? window.__MF_PLAY_VERSION__.trim() : "";
    var WASM_SIZES = window.__MF_PLAY_WASM_SIZES__ || {};
    var SCRIPT_SRC = PLAY_VERSION
        ? "/play/mellifluous-web.js?v=" + encodeURIComponent(PLAY_VERSION)
        : "/play/mellifluous-web.js";
    var VERSION_URL = "/play/version.json";
    var RELOAD_GUARD_KEY = "mf_play_reloaded_version";

    // Strip our own auto-update cache-bust query param so the address bar stays clean.
    try {
        if (window.location && window.location.search && window.history && typeof window.history.replaceState === "function") {
            var params = new URLSearchParams(window.location.search);
            if (params.has("v")) {
                params.delete("v");
                var cleanQuery = params.toString();
                var cleanUrl = window.location.pathname + (cleanQuery ? "?" + cleanQuery : "") + (window.location.hash || "");
                window.history.replaceState(window.history.state, "", cleanUrl);
            }
        }
    } catch {
        // Ignore restricted history contexts.
    }

    var loaderEl = document.getElementById("play-loader");
    var barEl = document.getElementById("play-bar");
    var statusEl = document.getElementById("play-status");
    var bytesEl = document.getElementById("play-bytes");
    var errorEl = document.getElementById("play-error");
    var errorTitleEl = document.getElementById("play-error-title");
    var errorBodyEl = document.getElementById("play-error-body");
    var retryBtn = document.getElementById("play-retry");
    var targetEl = document.getElementById("ComposeTarget");

    var settled = false;
    var origFetch = window.fetch ? window.fetch.bind(window) : null;
    var observer = null;

    if (retryBtn) {
        retryBtn.addEventListener("click", function () {
            window.location.reload();
        });
    }

    function formatMb(bytes) {
        return (bytes / (1024 * 1024)).toFixed(1);
    }

    function isAppleTouchBrowser() {
        try {
            var ua = (window.navigator && window.navigator.userAgent) || "";
            if (/iP(hone|od|ad)/i.test(ua)) return true;
            return Boolean(window.navigator && window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
        } catch {
            return false;
        }
    }

    // Prevent laptop touchpad horizontal overscroll (wheel deltaX) at LazyRow edges from triggering browser Back/Forward.
    // Registered in bubble phase so Compose's <canvas> wheel listener scrolls horizontally first.
    if (targetEl) {
        targetEl.addEventListener(
            "wheel",
            function (event) {
                if (event.deltaX !== 0 && !event.ctrlKey) {
                    event.preventDefault();
                }
            },
            { passive: false }
        );
    }

    // Block iOS/iPadOS Safari horizontal edge-swipe history navigation without interfering with normal taps.
    if (targetEl && isAppleTouchBrowser()) {
        targetEl.addEventListener(
            "touchstart",
            function (event) {
                if (!event.touches || event.touches.length !== 1) return;
                var x = event.touches[0].clientX;
                if (x <= 20 || x >= window.innerWidth - 20) {
                    event.preventDefault();
                }
            },
            { passive: false }
        );
    }

    function cleanup() {
        if (origFetch && window.fetch !== origFetch) {
            window.fetch = origFetch;
        }
        if (observer) {
            observer.disconnect();
            observer = null;
        }
        window.removeEventListener("unhandledrejection", onUnhandledRejection);
    }

    function showError(title, message, allowRetry) {
        if (settled) return;
        settled = true;
        cleanup();
        if (loaderEl) loaderEl.remove();
        if (errorTitleEl) errorTitleEl.textContent = title;
        if (errorBodyEl) errorBodyEl.textContent = message;
        if (retryBtn) retryBtn.style.display = allowRetry ? "inline-flex" : "none";
        if (errorEl) errorEl.classList.add("is-visible");
    }

    function dismissLoader() {
        if (settled) return;
        settled = true;
        cleanup();
        if (!loaderEl) return;
        loaderEl.classList.add("is-hidden");
        window.setTimeout(function () {
            if (loaderEl && loaderEl.parentNode) {
                loaderEl.parentNode.removeChild(loaderEl);
            }
        }, 240);
    }

    function onUnhandledRejection(event) {
        var reason = event && event.reason;
        var msg = reason && reason.message ? reason.message : String(reason || "Unknown error");
        showError(
            "Unable to Start Mellifluous Web",
            "The web player failed to download or initialize (" + msg + ").",
            true
        );
    }

    try {
        var probe = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 95, 1, 127, 0]);
        if (!window.WebAssembly || !WebAssembly.validate(probe)) {
            showError(
                "Browser WasmGC Support Required",
                "Mellifluous Web requires WebAssembly Garbage Collection (WasmGC). Use Chrome 119+, Edge 119+, Firefox 120+, or Safari 18.2+.",
                false
            );
            return;
        }
    } catch {
        showError(
            "Browser WasmGC Support Required",
            "Mellifluous Web requires WebAssembly Garbage Collection (WasmGC). Use Chrome 119+, Edge 119+, Firefox 120+, or Safari 18.2+.",
            false
        );
        return;
    }

    var totalExpected = 0;
    var knownNames = Object.keys(WASM_SIZES);
    for (var i = 0; i < knownNames.length; i++) {
        totalExpected += WASM_SIZES[knownNames[i]] || 0;
    }

    var loadedByUrl = {};
    var extraExpectedByUrl = {};

    function updateProgress() {
        if (settled) return;
        var loaded = 0;
        var urls = Object.keys(loadedByUrl);
        for (var idx = 0; idx < urls.length; idx++) {
            loaded += loadedByUrl[urls[idx]];
        }
        var total = totalExpected;
        var extraUrls = Object.keys(extraExpectedByUrl);
        for (var j = 0; j < extraUrls.length; j++) {
            total += extraExpectedByUrl[extraUrls[j]];
        }

        if (total > 0) {
            var clamped = Math.min(loaded, total);
            var pct = Math.min(100, Math.round((clamped / total) * 100));
            if (barEl) {
                barEl.classList.add("is-determinate");
                barEl.style.width = pct + "%";
            }
            if (bytesEl) bytesEl.textContent = formatMb(clamped) + " / " + formatMb(total) + " MB";
            if (statusEl) statusEl.textContent = pct >= 100 ? "Starting player..." : "Downloading player engine...";
        } else if (loaded > 0) {
            if (bytesEl) bytesEl.textContent = formatMb(loaded) + " MB";
            if (statusEl) statusEl.textContent = "Downloading player engine...";
        }
    }

    function extractFileName(rawUrl) {
        var clean = rawUrl.split("#")[0].split("?")[0];
        var slash = clean.lastIndexOf("/");
        return slash >= 0 ? clean.slice(slash + 1) : clean;
    }

    if (origFetch && typeof ReadableStream !== "undefined") {
        window.fetch = function (input, init) {
            var url = typeof input === "string" ? input : (input && input.url) ? input.url : "";
            var fileName = extractFileName(url);
            if (!fileName.endsWith(".wasm")) {
                return origFetch(input, init);
            }
            return origFetch(input, init).then(function (response) {
                if (!response.ok || !response.body) {
                    return response;
                }
                var key = fileName || url;
                var knownSize = WASM_SIZES[fileName] || 0;
                if (!knownSize) {
                    var cl = parseInt(response.headers.get("content-length") || "0", 10);
                    if (cl > 0) extraExpectedByUrl[key] = cl;
                }
                if (!(key in loadedByUrl)) {
                    loadedByUrl[key] = 0;
                }
                var reader = response.body.getReader();
                var stream = new ReadableStream({
                    pull: function (controller) {
                        return reader.read().then(function (result) {
                            if (result.done) {
                                if (knownSize > 0) {
                                    loadedByUrl[key] = knownSize;
                                    updateProgress();
                                }
                                controller.close();
                                return;
                            }
                            if (result.value) {
                                var next = loadedByUrl[key] + result.value.byteLength;
                                loadedByUrl[key] = knownSize > 0 ? Math.min(next, knownSize) : next;
                                updateProgress();
                                controller.enqueue(result.value);
                            }
                        }).catch(function (err) {
                            controller.error(err);
                            throw err;
                        });
                    },
                    cancel: function (reason) {
                        return reader.cancel(reason);
                    }
                });
                var headers = new Headers(response.headers);
                headers.delete("content-encoding");
                headers.delete("content-length");
                if (!headers.get("content-type")) {
                    headers.set("content-type", "application/wasm");
                }
                return new Response(stream, {
                    status: response.status,
                    statusText: response.statusText,
                    headers: headers
                });
            });
        };
    }

    window.addEventListener("unhandledrejection", onUnhandledRejection);

    if (targetEl) {
        observer = new MutationObserver(function () {
            if (targetEl.querySelector("canvas")) {
                window.requestAnimationFrame(function () {
                    window.requestAnimationFrame(dismissLoader);
                });
            }
        });
        observer.observe(targetEl, { childList: true, subtree: true });
    }

    function clearPlayCaches() {
        try {
            if (!window.caches || typeof window.caches.keys !== "function") {
                return Promise.resolve();
            }
            return window.caches.keys().then(function (keys) {
                var playKeys = keys.filter(function (key) {
                    return /(play|mellifluous)/i.test(key);
                });
                return Promise.all(playKeys.map(function (key) {
                    return window.caches.delete(key);
                }));
            }).catch(function () {
                return undefined;
            });
        } catch {
            return Promise.resolve();
        }
    }

    function checkVersionAndUpdateIfStale() {
        if (!origFetch || !PLAY_VERSION) {
            return Promise.resolve(false);
        }
        var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        var timerId = controller
            ? window.setTimeout(function () {
                try {
                    controller.abort();
                } catch {
                    // Ignore abort errors.
                }
            }, 2500)
            : null;
        var fetchOpts = { cache: "no-store" };
        if (controller) {
            fetchOpts.signal = controller.signal;
        }
        return origFetch(VERSION_URL + "?_=" + Date.now(), fetchOpts)
            .then(function (resp) {
                if (!resp || !resp.ok) return null;
                return resp.json();
            })
            .then(function (meta) {
                var remoteVersion = meta && typeof meta.version === "string" ? meta.version.trim() : "";
                if (!remoteVersion || remoteVersion === PLAY_VERSION) {
                    try {
                        window.sessionStorage.removeItem(RELOAD_GUARD_KEY);
                    } catch {
                        // Ignore storage failures.
                    }
                    return false;
                }
                var alreadyReloaded = "";
                try {
                    alreadyReloaded = window.sessionStorage.getItem(RELOAD_GUARD_KEY) || "";
                } catch {
                    alreadyReloaded = "";
                }
                if (alreadyReloaded === remoteVersion) {
                    return false;
                }
                try {
                    window.sessionStorage.setItem(RELOAD_GUARD_KEY, remoteVersion);
                } catch {
                    // Ignore storage failures.
                }
                if (statusEl) {
                    statusEl.textContent = "Updating to " + remoteVersion + "...";
                }
                return clearPlayCaches().then(function () {
                    window.location.replace("/play/?v=" + encodeURIComponent(remoteVersion));
                    return true;
                });
            })
            .catch(function () {
                return false;
            })
            .finally(function () {
                if (timerId !== null) {
                    window.clearTimeout(timerId);
                }
            });
    }

    window.addEventListener("pageshow", function (event) {
        if (event && event.persisted) {
            checkVersionAndUpdateIfStale();
        }
    });

    function bootRuntime() {
        if (statusEl) statusEl.textContent = "Loading web runtime...";
        var script = document.createElement("script");
        script.src = SCRIPT_SRC;
        script.async = true;
        script.onerror = function () {
            showError(
                "Unable to Download Mellifluous Web",
                "Could not load the web player runtime. Check your connection and try again.",
                true
            );
        };
        document.body.appendChild(script);
    }

    if (statusEl) statusEl.textContent = "Checking for updates...";
    checkVersionAndUpdateIfStale().then(function (reloading) {
        if (!reloading) {
            bootRuntime();
        }
    });
})();
