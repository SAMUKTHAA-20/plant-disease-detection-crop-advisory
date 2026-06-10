"use client"
import { Globe } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Language } from "@/lib/i18n"

interface LanguageSwitcherProps {
  currentLanguage: Language
  onLanguageChange: (language: Language) => void
}

export function LanguageSwitcher({ currentLanguage, onLanguageChange }: LanguageSwitcherProps) {
  const languages = [
    { code: "en" as Language, name: "English", nativeName: "English" },
    { code: "ta" as Language, name: "Tamil", nativeName: "தமிழ்" },
    { code: "hi" as Language, name: "Hindi", nativeName: "हिन्दी" },
    { code: "te" as Language, name: "Telugu", nativeName: "తెలుగు" },
    { code: "kn" as Language, name: "Kannada", nativeName: "ಕನ್ನಡ" },
  ]

  const currentLang = languages.find((lang) => lang.code === currentLanguage) ?? languages[0]

  return (
    <Select value={currentLanguage} onValueChange={(value) => onLanguageChange(value as Language)}>
      <SelectTrigger size="sm" className="gap-2 bg-transparent text-foreground hover:text-primary active:text-primary/80">
        <Globe className="h-4 w-4" />
        <SelectValue placeholder="English" />
      </SelectTrigger>
      <SelectContent className="min-w-[12rem]">
        {languages.map((language) => (
          <SelectItem key={language.code} value={language.code}>
            <div className="flex flex-col">
              <span className="font-medium">{language.nativeName}</span>
              <span className="text-xs text-muted-foreground">{language.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
