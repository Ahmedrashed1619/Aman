import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  // Initialize language and set document attributes immediately (synchronously)
  const [language, setLanguage] = useState(() => {
    // Get language from localStorage or default to 'en'
    const savedLanguage = localStorage.getItem("language") || "en";

    // Set document direction and language immediately (before React renders)
    if (typeof document !== "undefined") {
      document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = savedLanguage;
    }

    return savedLanguage;
  });

  const [translations, setTranslations] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load translations based on current language
    const loadTranslations = async () => {
      setIsLoading(true);
      try {
        const translationModule = await import(`../locales/${language}.json`);
        setTranslations(translationModule.default);
      } catch (error) {
        console.error(`Failed to load translations for ${language}:`, error);
        // Fallback to English if translation file doesn't exist
        if (language !== "en") {
          const enModule = await import(`../locales/en.json`);
          setTranslations(enModule.default);
        }
      } finally {
        // Mark as loaded in HTML to show content
        document.documentElement.setAttribute("data-loaded", "true");
        // Small delay to ensure smooth transition
        setTimeout(() => {
          setIsLoading(false);
        }, 100);
      }
    };

    loadTranslations();
  }, [language]);

  useEffect(() => {
    // Update document direction and language attribute
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "ar" : "en";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  const t = (key) => {
    // Support nested keys like "nav.home"
    const keys = key.split(".");
    let value = translations;
    for (const k of keys) {
      if (value && typeof value === "object") {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    return value || key;
  };

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t,
    translations,
    isLoading,
  };

  return (
    <LanguageContext.Provider value={value}>
      {isLoading ? (
        <div
          className="fixed inset-0 bg-white z-[9999] flex items-center justify-center"
          style={{
            fontFamily:
              language === "ar"
                ? "'Montserrat Arabic', sans-serif"
                : "'Poppins', sans-serif",
            direction: language === "ar" ? "rtl" : "ltr",
          }}
        >
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-green-600 mb-4"></div>
            <p className="text-gray-600 text-sm sm:text-base">
              {language === "ar" ? "جاري التحميل..." : "Loading..."}
            </p>
          </div>
        </div>
      ) : (
        children
      )}
    </LanguageContext.Provider>
  );
};
