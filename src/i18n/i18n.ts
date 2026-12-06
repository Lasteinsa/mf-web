import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import translationEN from './en.json'
import guidesAdvancedEN from './guides-advanced-en.json'
import guidesAdvancedID from './guides-advanced-id.json'
import guidesCoreEN from './guides-core-en.json'
import guidesCoreID from './guides-core-id.json'
import translationID from './id.json'

const STORAGE_KEY = 'language'

function readSavedLanguage(): string {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'id' || saved === 'en' ? saved : 'en'
  } catch {
    return 'en'
  }
}

export function setAppLanguage(next: 'en' | 'id'): boolean {
  void i18n.changeLanguage(next)
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
    return true
  } catch {
    return false
  }
}

const resources = {
  en: {
    translation: {
      ...translationEN,
      guide: {
        ...translationEN.guide,
        ...guidesCoreEN,
        ...guidesAdvancedEN,
      },
    },
  },
  id: {
    translation: {
      ...translationID,
      guide: {
        ...translationID.guide,
        ...guidesCoreID,
        ...guidesAdvancedID,
      },
    },
  },
}

void i18n.use(initReactI18next).init({
  resources,
  lng: readSavedLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
