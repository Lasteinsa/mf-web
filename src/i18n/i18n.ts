import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import translationEN from './en.json'
import translationID from './id.json'

export type AppLanguage = 'en' | 'id'

const STORAGE_KEY = 'language'
const guideBundlePromises = new Map<AppLanguage, Promise<void>>()

function syncDocumentLanguage(lang: AppLanguage): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang
  }
}

function readSavedLanguage(): AppLanguage {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'id' || saved === 'en' ? saved : 'en'
  } catch {
    return 'en'
  }
}

export function getAppLanguage(): AppLanguage {
  return i18n.language === 'id' ? 'id' : 'en'
}

export function ensureGuideTranslations(lang: AppLanguage): Promise<void> {
  const existing = guideBundlePromises.get(lang)
  if (existing) return existing

  const promise = (
    lang === 'id'
      ? Promise.all([import('./guides-core-id.json'), import('./guides-advanced-id.json')])
      : Promise.all([import('./guides-core-en.json'), import('./guides-advanced-en.json')])
  )
    .then(([core, advanced]) => {
      i18n.addResourceBundle(
        lang,
        'translation',
        { guide: { ...core.default, ...advanced.default } },
        true,
        true,
      )
    })
    .catch((error: unknown) => {
      guideBundlePromises.delete(lang)
      throw error
    })

  guideBundlePromises.set(lang, promise)
  return promise
}

export function setAppLanguage(next: AppLanguage): boolean {
  const applyLanguage = () => {
    void i18n.changeLanguage(next)
    syncDocumentLanguage(next)
  }

  if (guideBundlePromises.size > 0 && !guideBundlePromises.has(next)) {
    void ensureGuideTranslations(next).then(applyLanguage, applyLanguage)
  } else {
    applyLanguage()
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, next)
    return true
  } catch {
    return false
  }
}

const initialLanguage = readSavedLanguage()

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: translationEN },
    id: { translation: translationID },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

syncDocumentLanguage(initialLanguage)

export default i18n
