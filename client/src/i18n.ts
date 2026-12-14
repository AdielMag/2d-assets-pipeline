import { createContext, useContext } from 'react'
import { zhCN } from './zh-CN'

export type Language = 'en' | 'zh-CN'
export const LanguageContext = createContext<Language>('en')

// Interpolate after lookup so names, paths and other user data stay verbatim.
function format(message: string, ...values: unknown[]) {
  if (!values.length) return message
  return message.replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)]))
}

function chinese(message: string, ...values: unknown[]) {
  return format(zhCN.get(message) ?? message, ...values)
}

export function useTranslate() {
  return useContext(LanguageContext) === 'zh-CN' ? chinese : format
}
