import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Language {
  code: string;
  name: string;
  flag: string;
}

interface LanguageContextType {
  currentLanguage: Language;
  setCurrentLanguage: (language: Language) => void;
  translations: Record<string, Record<string, string>>;
  t: (key: string) => string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' }
];

const translations = {
  en: {
    // Language Selection
    'language.title': 'Welcome to Samriddhi',
    'language.subtitle': 'Empowering Women Through Opportunities',
    'language.select': 'Select Your Language',
    'language.continue': 'Continue',
    
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.userLogin': 'User Login',
    'auth.adminLogin': 'Admin Login',
    'auth.name': 'Full Name',
    'auth.age': 'Age',
    'auth.email': 'Email',
    'auth.phone': 'Phone Number',
    'auth.aadhaar': 'Aadhaar Number',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.uploadAadhaar': 'Upload Aadhaar Document',
    'auth.skills': 'Select Skills/Interests',
    'auth.createAccount': 'Create Account',
    'auth.signIn': 'Sign In',
    'auth.forgotPassword': 'Forgot Password?',
    
    // Dashboard
    'dashboard.welcome': 'Welcome',
    'dashboard.jobs': 'Jobs',
    'dashboard.skills': 'Skills',
    'dashboard.mentorship': 'Mentorship',
    'dashboard.community': 'Community Wisdom',
    'dashboard.jobsDesc': 'Find work-from-home opportunities',
    'dashboard.skillsDesc': 'Develop new skills and earn certificates',
    'dashboard.mentorshipDesc': 'Connect with experienced mentors',
    'dashboard.communityDesc': 'Get guidance from elderly women',
    
    // Jobs
    'jobs.title': 'Work From Home Opportunities',
    'jobs.filter': 'Filter Jobs',
    'jobs.partTime': 'Part Time',
    'jobs.fullTime': 'Full Time',
    'jobs.remote': 'Remote',
    'jobs.salary': 'Salary',
    'jobs.apply': 'Apply Now',
    
    // Community Wisdom
    'community.title': 'Community Wisdom Hub',
    'community.subtitle': 'Get guidance from experienced women',
    'community.parenting': 'Parenting & Childcare',
    'community.family': 'Family & Relationships',
    'community.health': 'Health & Wellness',
    'community.career': 'Career & Work-Life Balance',
    'community.growth': 'Life Guidance & Personal Growth',
    'community.culture': 'Traditions & Culture',
    'community.finance': 'Home & Financial Management',
    'community.askQuestion': 'Ask a Question',
    'community.startChat': 'Start Chat'
  },
  hi: {
    // Language Selection
    'language.title': 'समृद्धि में आपका स्वागत है',
    'language.subtitle': 'अवसरों के माध्यम से महिलाओं का सशक्तिकरण',
    'language.select': 'अपनी भाषा चुनें',
    'language.continue': 'आगे बढ़ें',
    
    // Auth
    'auth.login': 'लॉगिन',
    'auth.register': 'पंजीकरण',
    'auth.userLogin': 'उपयोगकर्ता लॉगिन',
    'auth.adminLogin': 'व्यवस्थापक लॉगिन',
    'auth.name': 'पूरा नाम',
    'auth.age': 'उम्र',
    'auth.email': 'ईमेल',
    'auth.phone': 'फोन नंबर',
    'auth.aadhaar': 'आधार नंबर',
    'auth.password': 'पासवर्ड',
    'auth.confirmPassword': 'पासवर्ड की पुष्टि करें',
    'auth.uploadAadhaar': 'आधार दस्तावेज़ अपलोड करें',
    'auth.skills': 'कौशल/रुचियां चुनें',
    'auth.createAccount': 'खाता बनाएं',
    'auth.signIn': 'साइन इन करें',
    'auth.forgotPassword': 'पासवर्ड भूल गए?',
    
    // Dashboard
    'dashboard.welcome': 'स्वागत है',
    'dashboard.jobs': 'नौकरियां',
    'dashboard.skills': 'कौशल',
    'dashboard.mentorship': 'मार्गदर्शन',
    'dashboard.community': 'सामुदायिक ज्ञान',
    'dashboard.jobsDesc': 'घर से काम के अवसर खोजें',
    'dashboard.skillsDesc': 'नए कौशल विकसित करें और प्रमाणपत्र अर्जित करें',
    'dashboard.mentorshipDesc': 'अनुभवी मेंटर्स से जुड़ें',
    'dashboard.communityDesc': 'बुजुर्ग महिलाओं से मार्गदर्शन प्राप्त करें',
    
    // Community Wisdom
    'community.title': 'सामुदायिक ज्ञान केंद्र',
    'community.subtitle': 'अनुभवी महिलाओं से मार्गदर्शन प्राप्त करें',
    'community.parenting': 'पेरेंटिंग और बाल देखभाल',
    'community.family': 'पारिवारिक और रिश्ते',
    'community.health': 'स्वास्थ्य और कल्याण',
    'community.career': 'करियर और वर्क-लाइफ बैलेंस',
    'community.growth': 'जीवन मार्गदर्शन और व्यक्तिगत विकास',
    'community.culture': 'परंपरा और संस्कृति',
    'community.finance': 'घर और वित्तीय प्रबंधन',
    'community.askQuestion': 'प्रश्न पूछें',
    'community.startChat': 'चैट शुरू करें'
  },
  te: {
    // Language Selection
    'language.title': 'సమృద్ధికి స్వాగతం',
    'language.subtitle': 'అవకాశాల ద్వారా మహిళా సాధికారత',
    'language.select': 'మీ భాషను ఎంచుకోండి',
    'language.continue': 'కొనసాగించు',
    
    // Auth
    'auth.login': 'లాగిన్',
    'auth.register': 'రిజిస్టర్',
    'auth.userLogin': 'యూజర్ లాగిన్',
    'auth.adminLogin': 'అడ్మిన్ లాగిన్',
    'auth.name': 'పూర్తి పేరు',
    'auth.age': 'వయస్సు',
    'auth.email': 'ఇమెయిల్',
    'auth.phone': 'ఫోన్ నంబర్',
    'auth.aadhaar': 'ఆధార్ నంబర్',
    'auth.password': 'పాస్‌వర్డ్',
    'auth.confirmPassword': 'పాస్‌వర్డ్ నిర్ధారించండి',
    'auth.uploadAadhaar': 'ఆధార్ పత్రం అప్‌లోడ్ చేయండి',
    'auth.skills': 'నైపుణ్యాలు/అభిరుచులను ఎంచుకోండి',
    'auth.createAccount': 'ఖాతా సృష్టించండి',
    'auth.signIn': 'సైన్ ఇన్',
    'auth.forgotPassword': 'పాస్‌వర్డ్ మర్చిపోయారా?',
    
    // Dashboard
    'dashboard.welcome': 'స్వాగతం',
    'dashboard.jobs': 'ఉద్యోగాలు',
    'dashboard.skills': 'నైపుణ్యాలు',
    'dashboard.mentorship': 'మెంటర్‌షిప్',
    'dashboard.community': 'కమ్యూనిటీ వివేకం',
    'dashboard.jobsDesc': 'ఇంటి నుండి పని అవకాశాలను కనుగొనండి',
    'dashboard.skillsDesc': 'కొత్త నైపుణ్యాలను అభివృద్ధి చేసి సర్టిఫికేట్లు సంపాదించండి',
    'dashboard.mentorshipDesc': 'అనుభవజ్ఞులైన మెంటర్లతో కనెక్ట్ అవ్వండి',
    'dashboard.communityDesc': 'వయస్సు అధికమైన మహిళల నుండి మార్గదర్శనం పొందండి',
    
    // Community Wisdom
    'community.title': 'కమ్యూనిటీ వివేక కేంద్రం',
    'community.subtitle': 'అనుభవజ్ఞులైన మహిళల నుండి మార్గదర్శనం పొందండి',
    'community.parenting': 'పేరెంటింగ్ & పిల్లల సంరక్షణ',
    'community.family': 'కుటుంబం & సంబంధాలు',
    'community.health': 'ఆరోగ్యం & సంక్షేమం',
    'community.career': 'కెరీర్ & వర్క్-లైఫ్ బ్యాలెన్స్',
    'community.growth': 'జీవిత మార్గదర్శనం & వ్యక్తిగత వృద్ధి',
    'community.culture': 'సంప్రదాయాలు & సంస్కృతి',
    'community.finance': 'ఇల్లు & ఆర్థిక నిర్వహణ',
    'community.askQuestion': 'ప్రశ్న అడగండి',
    'community.startChat': 'చాట్ ప్రారంభించండి'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);

  const t = (key: string): string => {
    return translations[currentLanguage.code as keyof typeof translations]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      setCurrentLanguage,
      translations,
      t
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export { languages };