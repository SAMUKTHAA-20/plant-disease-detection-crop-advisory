"use client"

import { useState } from "react"
import { Leaf, Camera, MessageCircle, TrendingUp, Shield, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useTranslation, type Language } from "@/lib/i18n"
import Link from "next/link"

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en")
  const { t } = useTranslation(language)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">PlantCare AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="#features"
              className="text-foreground hover:text-primary focus-visible:text-primary active:text-primary/80 transition-colors"
            >
              {t.nav.features}
            </Link>
            <Link
              href="#about"
              className="text-foreground hover:text-primary focus-visible:text-primary active:text-primary/80 transition-colors"
            >
              {t.nav.about}
            </Link>
            <LanguageSwitcher currentLanguage={language} onLanguageChange={setLanguage} />
            <Button variant="outline" size="sm" className="text-foreground hover:text-primary active:text-primary/80" asChild>
              <Link href="/auth/login">{t.common.signIn}</Link>
            </Button>
            <Button size="sm" className="text-foreground hover:text-primary active:text-primary/80" asChild>
              <Link href="/auth/register">{t.common.getStarted}</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6">{t.home.heroTitle}</h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">{t.home.heroSubtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/auth/register">{t.home.startFreeDiagnosis}</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
              <Link href="/demo">{t.home.viewDemo}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{t.home.featuresTitle}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t.home.featuresSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <Camera className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{t.home.diseaseDetectionTitle}</CardTitle>
                <CardDescription>{t.home.diseaseDetectionDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• {language === "ta" ? "நிகழ்நேர படம் பகுப்பாய்வு" : "Real-time image analysis"}</li>
                  <li>• {language === "ta" ? "95%+ துல்லியம் விகிதம்" : "95%+ accuracy rate"}</li>
                  <li>• {language === "ta" ? "சிகிச்சை பரிந்துரைகள்" : "Treatment recommendations"}</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <MessageCircle className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{t.home.chatbotTitle}</CardTitle>
                <CardDescription>{t.home.chatbotDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• {language === "ta" ? "24/7 நிபுணர் ஆலோசனை" : "24/7 expert consultation"}</li>
                  <li>• {language === "ta" ? "உரை மற்றும் குரல் உள்ளீடு" : "Text and voice input"}</li>
                  <li>• {language === "ta" ? "தனிப்பயனாக்கப்பட்ட பரிந்துரைகள்" : "Personalized recommendations"}</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{t.home.cropAdvisoryTitle}</CardTitle>
                <CardDescription>{t.home.cropAdvisoryDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• {language === "ta" ? "மண் அளவுரு பகுப்பாய்வு" : "Soil parameter analysis"}</li>
                  <li>• {language === "ta" ? "வானிலை அடிப்படையிலான பரிந்துரைகள்" : "Weather-based recommendations"}</li>
                  <li>• {language === "ta" ? "உகந்த நடவு அட்டவணைகள்" : "Optimal planting schedules"}</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{t.home.secureDataTitle}</CardTitle>
                <CardDescription>{t.home.secureDataDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• {language === "ta" ? "குறியாக்கப்பட்ட தரவு சேமிப்பு" : "Encrypted data storage"}</li>
                  <li>• {language === "ta" ? "முழுமையான கண்டறிதல் வரலாறு" : "Complete diagnosis history"}</li>
                  <li>• {language === "ta" ? "முன்னேற்ற கண்காணிப்பு" : "Progress tracking"}</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <Globe className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{t.home.multilingualTitle}</CardTitle>
                <CardDescription>{t.home.multilingualDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• {language === "ta" ? "தமிழ் மொழி ஆதரவு" : "Tamil language support"}</li>
                  <li>• {language === "ta" ? "ஆங்கில இடைமுகம்" : "English interface"}</li>
                  <li>• {language === "ta" ? "பிராந்திய பயிர் அறிவு" : "Regional crop knowledge"}</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <Leaf className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{t.home.expertKnowledgeTitle}</CardTitle>
                <CardDescription>{t.home.expertKnowledgeDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• {language === "ta" ? "நோய் கலைக்களஞ்சியம்" : "Disease encyclopedia"}</li>
                  <li>• {language === "ta" ? "சிகிச்சை நெறிமுறைகள்" : "Treatment protocols"}</li>
                  <li>• {language === "ta" ? "தடுப்பு உத்திகள்" : "Prevention strategies"}</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">{t.home.ctaTitle}</h2>
            <p className="text-xl text-muted-foreground mb-8">{t.home.ctaSubtitle}</p>
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/auth/register">{t.home.startFreeTrial}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">PlantCare AI</span>
            </div>
            <p className="text-muted-foreground text-center md:text-right">{t.home.footerText}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
