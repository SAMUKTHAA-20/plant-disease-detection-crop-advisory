export type Language = "en" | "ta" | "hi" | "te" | "kn"

export interface Translations {
  // Common
  common: {
    loading: string
    save: string
    cancel: string
    back: string
    next: string
    submit: string
    signIn: string
    signUp: string
    signOut: string
    dashboard: string
    settings: string
    welcome: string
    getStarted: string
  }

  // Navigation
  nav: {
    home: string
    features: string
    about: string
    contact: string
    dashboard: string
    diseaseDetection: string
    chatbot: string
    cropAdvisory: string
    history: string
  }

  // Home page
  home: {
    title: string
    subtitle: string
    heroTitle: string
    heroSubtitle: string
    startFreeDiagnosis: string
    viewDemo: string
    featuresTitle: string
    featuresSubtitle: string
    diseaseDetectionTitle: string
    diseaseDetectionDesc: string
    chatbotTitle: string
    chatbotDesc: string
    cropAdvisoryTitle: string
    cropAdvisoryDesc: string
    secureDataTitle: string
    secureDataDesc: string
    multilingualTitle: string
    multilingualDesc: string
    expertKnowledgeTitle: string
    expertKnowledgeDesc: string
    ctaTitle: string
    ctaSubtitle: string
    startFreeTrial: string
    footerText: string
  }

  // Authentication
  auth: {
    welcomeBack: string
    signInSubtitle: string
    createAccount: string
    signUpSubtitle: string
    email: string
    password: string
    confirmPassword: string
    fullName: string
    location: string
    farmSize: string
    preferredLanguage: string
    forgotPassword: string
    dontHaveAccount: string
    alreadyHaveAccount: string
    signingIn: string
    creatingAccount: string
  }

  // Disease Detection
  diseaseDetection: {
    title: string
    subtitle: string
    uploadTitle: string
    uploadSubtitle: string
    chooseFile: string
    useCamera: string
    capturePhoto: string
    analyzeImage: string
    analyzing: string
    uploadNew: string
    analysisResults: string
    confidence: string
    immediatetreatment: string
    preventionTips: string
    saveToHistory: string
    supportedFormats: string
  }

  // Chatbot
  chatbot: {
    title: string
    online: string
    welcomeMessage: string
    placeholder: string
    helpText: string
  }

  // Crop Advisory
  cropAdvisory: {
    title: string
    subtitle: string
    farmDetails: string
    currentCrop: string
    soilParameters: string
    soilTestResults: string
    phLevel: string
    nitrogen: string
    phosphorus: string
    potassium: string
    organicMatter: string
    soilMoisture: string
    getRecommendations: string
    weatherConditions: string
    weatherSubtitle: string
    temperature: string
    humidity: string
    rainfall: string
    windSpeed: string
    uvIndex: string
    forecast: string
    cropRecommendations: string
    recommendationsSubtitle: string
    suitabilityScore: string
    whyThisCropWorks: string
    recommendedActions: string
  }
}

export const translations: Record<Language, Translations> = {
  en: {
    common: {
      loading: "Loading...",
      save: "Save",
      cancel: "Cancel",
      back: "Back",
      next: "Next",
      submit: "Submit",
      signIn: "Sign In",
      signUp: "Sign Up",
      signOut: "Sign Out",
      dashboard: "Dashboard",
      settings: "Settings",
      welcome: "Welcome",
      getStarted: "Get Started",
    },
    nav: {
      home: "Home",
      features: "Features",
      about: "About",
      contact: "Contact",
      dashboard: "Dashboard",
      diseaseDetection: "Disease Detection",
      chatbot: "AI Assistant",
      cropAdvisory: "Crop Advisory",
      history: "History",
    },
    home: {
      title: "PlantCare AI - Plant Disease Detection",
      subtitle: "AI-powered plant disease detection and crop advisory platform",
      heroTitle: "AI-Powered Plant Disease Detection",
      heroSubtitle:
        "Protect your crops with advanced AI technology. Get instant disease diagnosis, treatment recommendations, and expert crop advisory services.",
      startFreeDiagnosis: "Start Free Diagnosis",
      viewDemo: "View Demo",
      featuresTitle: "Comprehensive Plant Care Platform",
      featuresSubtitle: "Everything you need to maintain healthy crops and maximize your harvest",
      diseaseDetectionTitle: "Disease Detection",
      diseaseDetectionDesc: "Upload or capture plant images for instant AI-powered disease identification",
      chatbotTitle: "AI Chatbot Assistant",
      chatbotDesc: "Get expert advice through our intelligent conversational AI",
      cropAdvisoryTitle: "Crop Advisory",
      cropAdvisoryDesc: "Data-driven insights based on soil conditions and weather patterns",
      secureDataTitle: "Secure Data Storage",
      secureDataDesc: "All your plant health data and history stored securely",
      multilingualTitle: "Multilingual Support",
      multilingualDesc: "Available in Tamil, English, and more languages",
      expertKnowledgeTitle: "Expert Knowledge Base",
      expertKnowledgeDesc: "Access to comprehensive agricultural expertise and best practices",
      ctaTitle: "Ready to Protect Your Crops?",
      ctaSubtitle: "Join thousands of farmers using AI to improve their crop health and yields",
      startFreeTrial: "Start Your Free Trial",
      footerText: "© 2025 PlantCare AI. Empowering farmers with AI technology.",
    },
    auth: {
      welcomeBack: "Welcome Back",
      signInSubtitle: "Sign in to your account to continue",
      createAccount: "Create Account",
      signUpSubtitle: "Join thousands of farmers using AI for crop care",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      fullName: "Full Name",
      location: "Location",
      farmSize: "Farm Size (acres)",
      preferredLanguage: "Preferred Language",
      forgotPassword: "Forgot password?",
      dontHaveAccount: "Don't have an account?",
      alreadyHaveAccount: "Already have an account?",
      signingIn: "Signing in...",
      creatingAccount: "Creating account...",
    },
    diseaseDetection: {
      title: "AI Plant Disease Detection",
      subtitle: "Upload or capture a photo of your plant for instant AI-powered disease diagnosis",
      uploadTitle: "Upload Plant Image",
      uploadSubtitle: "Choose a clear photo of the affected plant leaves or stems",
      chooseFile: "Choose File",
      useCamera: "Use Camera",
      capturePhoto: "Capture Photo",
      analyzeImage: "Analyze Image",
      analyzing: "Analyzing...",
      uploadNew: "Upload New",
      analysisResults: "Analysis Results",
      confidence: "Confidence",
      immediatetreatment: "Immediate Treatment",
      preventionTips: "Prevention Tips",
      saveToHistory: "Save to History",
      supportedFormats: "Supported formats: JPG, PNG, WebP • Max size: 10MB",
    },
    chatbot: {
      title: "AI Assistant",
      online: "Online",
      welcomeMessage:
        "Hello! I'm your AI farming assistant. I can help you with plant diseases, crop management, soil health, and general farming advice. How can I assist you today?",
      placeholder: "Ask me about plant diseases, soil health, pest control...",
      helpText: "Ask about plant diseases, soil health, pest control, watering, and more",
    },
    cropAdvisory: {
      title: "Smart Crop Advisory System",
      subtitle: "Get data-driven crop recommendations based on soil conditions and weather patterns",
      farmDetails: "Farm Details",
      currentCrop: "Current Crop (Optional)",
      soilParameters: "Soil Parameters",
      soilTestResults: "Enter your soil test results",
      phLevel: "pH Level",
      nitrogen: "Nitrogen (N)",
      phosphorus: "Phosphorus (P)",
      potassium: "Potassium (K)",
      organicMatter: "Organic Matter",
      soilMoisture: "Soil Moisture",
      getRecommendations: "Get Crop Recommendations",
      weatherConditions: "Current Weather Conditions",
      weatherSubtitle: "Real-time weather data for your location",
      temperature: "Temperature",
      humidity: "Humidity",
      rainfall: "Rainfall",
      windSpeed: "Wind Speed",
      uvIndex: "UV Index",
      forecast: "Forecast",
      cropRecommendations: "Crop Recommendations",
      recommendationsSubtitle: "Based on your soil conditions and current weather",
      suitabilityScore: "Suitability Score",
      whyThisCropWorks: "Why This Crop Works",
      recommendedActions: "Recommended Actions",
    },
  },
  ta: {
    common: {
      loading: "ஏற்றுகிறது...",
      save: "சேமி",
      cancel: "ரத்து",
      back: "பின்",
      next: "அடுத்து",
      submit: "சமர்ப்பி",
      signIn: "உள்நுழை",
      signUp: "பதிவு செய்",
      signOut: "வெளியேறு",
      dashboard: "முகப்பு",
      settings: "அமைப்புகள்",
      welcome: "வரவேற்கிறோம்",
      getStarted: "தொடங்கு",
    },
    nav: {
      home: "முகப்பு",
      features: "அம்சங்கள்",
      about: "பற்றி",
      contact: "தொடர்பு",
      dashboard: "முகப்பு",
      diseaseDetection: "நோய் கண்டறிதல்",
      chatbot: "AI உதவியாளர்",
      cropAdvisory: "பயிர் ஆலோசனை",
      history: "வரலாறு",
    },
    home: {
      title: "PlantCare AI - தாவர நோய் கண்டறிதல்",
      subtitle: "AI-சக்தி கொண்ட தாவர நோய் கண்டறிதல் மற்றும் பயிர் ஆலோசனை தளம்",
      heroTitle: "AI-சக்தி கொண்ட தாவர நோய் கண்டறிதல்",
      heroSubtitle:
        "மேம்பட்ட AI தொழில்நுட்பத்துடன் உங்கள் பயிர்களைப் பாதுகாக்கவும். உடனடி நோய் கண்டறிதல், சிகிச்சை பரிந்துரைகள் மற்றும் நிபுணர் பயிர் ஆலோசனை சேவைகளைப் பெறுங்கள்.",
      startFreeDiagnosis: "இலவச கண்டறிதலைத் தொடங்கு",
      viewDemo: "டெமோ பார்",
      featuresTitle: "விரிவான தாவர பராமரிப்பு தளம்",
      featuresSubtitle: "ஆரோக்கியமான பயிர்களை பராமரிக்கவும் உங்கள் அறுவடையை அதிகரிக்கவும் தேவையான அனைத்தும்",
      diseaseDetectionTitle: "நோய் கண்டறிதல்",
      diseaseDetectionDesc: "உடனடி AI-சக்தி கொண்ட நோய் அடையாளத்திற்காக தாவர படங்களை பதிவேற்றவும் அல்லது எடுக்கவும்",
      chatbotTitle: "AI சாட்பாட் உதவியாளர்",
      chatbotDesc: "எங்கள் அறிவார்ந்த உரையாடல் AI மூலம் நிபுணர் ஆலோசனை பெறுங்கள்",
      cropAdvisoryTitle: "பயிர் ஆலோசனை",
      cropAdvisoryDesc: "மண் நிலைமைகள் மற்றும் வானிலை முறைகளின் அடிப்படையில் தரவு-உந்துதல் நுண்ணறிவுகள்",
      secureDataTitle: "பாதுகாப்பான தரவு சேமிப்பு",
      secureDataDesc: "உங்கள் அனைத்து தாவர ஆரோக்கிய தரவு மற்றும் வரலாறு பாதுகாப்பாக சேமிக்கப்பட்டுள்ளது",
      multilingualTitle: "பல மொழி ஆதரவு",
      multilingualDesc: "தமிழ், ஆங்கிலம் மற்றும் பல மொழிகளில் கிடைக்கிறது",
      expertKnowledgeTitle: "நிபுணர் அறிவுத் தளம்",
      expertKnowledgeDesc: "விரிவான விவசாய நிபுணத்துவம் மற்றும் சிறந்த நடைமுறைகளுக்கான அணுகல்",
      ctaTitle: "உங்கள் பயிர்களைப் பாதுகாக்க தயாரா?",
      ctaSubtitle: "தங்கள் பயிர் ஆரோக்கியம் மற்றும் விளைச்சலை மேம்படுத்த AI ஐப் பயன்படுத்தும் ஆயிரக்கணக்கான விவசாயிகளுடன் சேருங்கள்",
      startFreeTrial: "உங்கள் இலவச சோதனையைத் தொடங்குங்கள்",
      footerText: "© 2025 PlantCare AI. AI தொழில்நுட்பத்துடன் விவசாயிகளை வலுப்படுத்துதல்.",
    },
    auth: {
      welcomeBack: "மீண்டும் வரவேற்கிறோம்",
      signInSubtitle: "தொடர உங்கள் கணக்கில் உள்நுழையவும்",
      createAccount: "கணக்கு உருவாக்கு",
      signUpSubtitle: "பயிர் பராமரிப்பிற்காக AI ஐப் பயன்படுத்தும் ஆயிரக்கணக்கான விவசாயிகளுடன் சேருங்கள்",
      email: "மின்னஞ்சல்",
      password: "கடவுச்சொல்",
      confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்து",
      fullName: "முழு பெயர்",
      location: "இடம்",
      farmSize: "பண்ணை அளவு (ஏக்கர்)",
      preferredLanguage: "விருப்பமான மொழி",
      forgotPassword: "கடவுச்சொல் மறந்துவிட்டதா?",
      dontHaveAccount: "கணக்கு இல்லையா?",
      alreadyHaveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
      signingIn: "உள்நுழைகிறது...",
      creatingAccount: "கணக்கு உருவாக்குகிறது...",
    },
    diseaseDetection: {
      title: "AI தாவர நோய் கண்டறிதல்",
      subtitle: "உடனடி AI-சக்தி கொண்ட நோய் கண்டறிதலுக்காக உங்கள் தாவரத்தின் புகைப்படத்தை பதிவேற்றவும் அல்லது எடுக்கவும்",
      uploadTitle: "தாவர படத்தை பதிவேற்று",
      uploadSubtitle: "பாதிக்கப்பட்ட தாவர இலைகள் அல்லது தண்டுகளின் தெளிவான புகைப்படத்தைத் தேர்ந்தெடுக்கவும்",
      chooseFile: "கோப்பைத் தேர்ந்தெடு",
      useCamera: "கேமராவைப் பயன்படுத்து",
      capturePhoto: "புகைப்படம் எடு",
      analyzeImage: "படத்தை பகுப்பாய்வு செய்",
      analyzing: "பகுப்பாய்வு செய்கிறது...",
      uploadNew: "புதியதை பதிவேற்று",
      analysisResults: "பகுப்பாய்வு முடிவுகள்",
      confidence: "நம்பிக்கை",
      immediatetreatment: "உடனடி சிகிச்சை",
      preventionTips: "தடுப்பு குறிப்புகள்",
      saveToHistory: "வரலாற்றில் சேமி",
      supportedFormats: "ஆதரிக்கப்படும் வடிவங்கள்: JPG, PNG, WebP • அதிகபட்ச அளவு: 10MB",
    },
    chatbot: {
      title: "AI உதவியாளர்",
      online: "ஆன்லைன்",
      welcomeMessage:
        "வணக்கம்! நான் உங்கள் AI விவசாய உதவியாளர். தாவர நோய்கள், பயிர் மேலாண்மை, மண் ஆரோக்கியம் மற்றும் பொதுவான விவசாய ஆலோசனைகளில் நான் உங்களுக்கு உதவ முடியும். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
      placeholder: "தாவர நோய்கள், மண் ஆரோக்கியம், பூச்சி கட்டுப்பாடு பற்றி கேளுங்கள்...",
      helpText: "தாவர நோய்கள், மண் ஆரோக்கியம், பூச்சி கட்டுப்பாடு, நீர்ப்பாசனம் மற்றும் பலவற்றைப் பற்றி கேளுங்கள்",
    },
    cropAdvisory: {
      title: "ஸ்மார்ட் பயிர் ஆலோசனை அமைப்பு",
      subtitle: "மண் நிலைமைகள் மற்றும் வானிலை முறைகளின் அடிப்படையில் தரவு-உந்துதல் பயிர் பரிந்துரைகளைப் பெறுங்கள்",
      farmDetails: "பண்ணை விவரங்கள்",
      currentCrop: "தற்போதைய பயிர் (விருப்பமானது)",
      soilParameters: "மண் அளவுருக்கள்",
      soilTestResults: "உங்கள் மண் சோதனை முடிவுகளை உள்ளிடவும்",
      phLevel: "pH அளவு",
      nitrogen: "நைட்ரஜன் (N)",
      phosphorus: "பாஸ்பரஸ் (P)",
      potassium: "பொட்டாசியம் (K)",
      organicMatter: "கரிம பொருள்",
      soilMoisture: "மண் ஈரப்பதம்",
      getRecommendations: "பயிர் பரிந்துரைகளைப் பெறு",
      weatherConditions: "தற்போதைய வானிலை நிலைமைகள்",
      weatherSubtitle: "உங்கள் இடத்திற்கான நிகழ்நேர வானிலை தரவு",
      temperature: "வெப்பநிலை",
      humidity: "ஈரப்பதம்",
      rainfall: "மழைப்பொழிவு",
      windSpeed: "காற்றின் வேகம்",
      uvIndex: "UV குறியீடு",
      forecast: "முன்னறிவிப்பு",
      cropRecommendations: "பயிர் பரிந்துரைகள்",
      recommendationsSubtitle: "உங்கள் மண் நிலைமைகள் மற்றும் தற்போதைய வானிலையின் அடிப்படையில்",
      suitabilityScore: "பொருத்தம் மதிப்பெண்",
      whyThisCropWorks: "இந்த பயிர் ஏன் வேலை செய்கிறது",
      recommendedActions: "பரிந்துரைக்கப்பட்ட செயல்கள்",
    },
  },
} as Record<Language, Translations>

translations.hi = translations.en
translations.te = translations.en
translations.kn = translations.en

export const useTranslation = (language: Language = "en") => {
  const t = translations[language]

  return {
    t,
    language,
    isRTL: false, // Tamil is LTR like English
  }
}
