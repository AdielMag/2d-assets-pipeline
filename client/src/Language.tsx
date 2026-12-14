import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { LanguageContext, type Language } from './i18n'

const ChangeLanguage = createContext<(lang: Language) => void>(() => {})
const storageKey = '2d-assets-pipeline.language'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    localStorage.getItem(storageKey) === 'zh-CN' ? 'zh-CN' : 'en',
  )

  useEffect(() => {
    document.documentElement.lang = language
    localStorage.setItem(storageKey, language)
  }, [language])

  return (
    <LanguageContext.Provider value={language}>
      <ChangeLanguage.Provider value={setLanguage}>{children}</ChangeLanguage.Provider>
    </LanguageContext.Provider>
  )
}

export function LanguageSelect() {
  const language = useContext(LanguageContext)
  const changeLanguage = useContext(ChangeLanguage)
  return (
    <select
      aria-label={language === 'en' ? 'Language' : '界面语言'}
      className="btn btn-secondary"
      value={language}
      onChange={(e) => changeLanguage(e.target.value as Language)}
    >
      <option lang="en" value="en">English</option>
      <option lang="zh-CN" value="zh-CN">简体中文</option>
    </select>
  )
}
