import { useLanguage } from "../context/LanguageContext";

// Base URL - Update this with your actual domain
export const BASE_URL = "https://amanalnukhba.com"; // Replace with your actual domain

export const getSEOData = (pathname, language) => {
  const isArabic = language === "ar";
  const basePath = pathname === "/" ? "" : pathname;

  const seoData = {
    "/": {
      en: {
        title: "Aman Al Nukhba - Professional Car Inspection Service in UAE",
        description:
          "Professional car inspection service in UAE. Comprehensive 200-point pre-purchase vehicle inspections with AI-powered reports. Expert technicians, detailed analysis, and transparent results. Book your inspection today!",
        keywords:
          "car inspection UAE, pre-purchase inspection, vehicle inspection, car inspection Dubai, car inspection Sharjah, used car inspection, vehicle diagnostic, car inspection service, automotive inspection, car check UAE",
        ogTitle: "Aman Al Nukhba - Professional Car Inspection Service in UAE",
        ogDescription:
          "Get expert car inspection services in UAE. Comprehensive 200-point inspections with AI-powered reports. Book your inspection today!",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "AutomotiveBusiness",
          name: "Aman Al Nukhba",
          description:
            "Professional car inspection service providing comprehensive 200-point pre-purchase vehicle inspections with AI-powered reports.",
          url: `${BASE_URL}`,
          logo: `${BASE_URL}/logo.webp`,
          image: `${BASE_URL}/hero_banner.webp`,
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Al Weam Center - Opposite Souq Al Haraj - Showroom No. 8",
            addressLocality: "Al Ruqa Al Hamra",
            addressRegion: "Sharjah",
            addressCountry: "AE",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+971-6-535-6383",
            contactType: "Customer Service",
            areaServed: "AE",
            availableLanguage: ["en", "ar"],
          },
          areaServed: {
            "@type": "Country",
            name: "United Arab Emirates",
          },
          priceRange: "AED 149+",
          serviceType: "Car Inspection Service",
        },
      },
      ar: {
        title: "أمان النخبة - خدمة فحص السيارات الاحترافية في الإمارات",
        description:
          "خدمة فحص السيارات الاحترافية في الإمارات. فحص شامل 200 نقطة للسيارات المستعملة مع تقارير مدعومة بالذكاء الاصطناعي. فنيون خبراء، تحليل مفصل، ونتائج شفافة. احجز فحصك اليوم!",
        keywords:
          "فحص السيارات الإمارات، فحص ما قبل الشراء، فحص المركبات، فحص السيارات دبي، فحص السيارات الشارقة، فحص السيارات المستعملة، تشخيص المركبات، خدمة فحص السيارات، فحص السيارات الإمارات",
        ogTitle: "أمان النخبة - خدمة فحص السيارات الاحترافية في الإمارات",
        ogDescription:
          "احصل على خدمة فحص السيارات الاحترافية في الإمارات. فحص شامل 200 نقطة مع تقارير مدعومة بالذكاء الاصطناعي. احجز فحصك اليوم!",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "AutomotiveBusiness",
          name: "أمان النخبة",
          description:
            "خدمة فحص السيارات الاحترافية التي توفر فحص شامل 200 نقطة للسيارات المستعملة مع تقارير مدعومة بالذكاء الاصطناعي.",
          url: `${BASE_URL}`,
          logo: `${BASE_URL}/logo.webp`,
          image: `${BASE_URL}/hero_banner.webp`,
          address: {
            "@type": "PostalAddress",
            streetAddress: "مركز الوئام - مقابل سوق الحراج - معرض رقم 8",
            addressLocality: "الرقة الحمراء",
            addressRegion: "الشارقة",
            addressCountry: "AE",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+971-6-535-6383",
            contactType: "خدمة العملاء",
            areaServed: "AE",
            availableLanguage: ["en", "ar"],
          },
          areaServed: {
            "@type": "Country",
            name: "الإمارات العربية المتحدة",
          },
          priceRange: "149+ درهم",
          serviceType: "خدمة فحص السيارات",
        },
      },
    },
    "/about": {
      en: {
        title: "About Us - Aman Al Nukhba | Professional Car Inspection Center",
        description:
          "Learn about Aman Al Nukhba, a leading car inspection center in UAE. Our mission, vision, and values. Expert technicians, advanced technology, and commitment to transparency.",
        keywords:
          "about Aman Al Nukhba, car inspection center UAE, vehicle inspection company, automotive inspection services, car inspection experts",
        ogTitle:
          "About Us - Aman Al Nukhba | Professional Car Inspection Center",
        ogDescription:
          "Learn about Aman Al Nukhba, a leading car inspection center in UAE. Expert technicians, advanced technology, and commitment to transparency.",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          mainEntity: {
            "@type": "Organization",
            name: "Aman Al Nukhba",
            description:
              "Professional car inspection center providing comprehensive vehicle inspection services in UAE.",
            url: `${BASE_URL}/about`,
            logo: `${BASE_URL}/logo.webp`,
          },
        },
      },
      ar: {
        title: "من نحن - أمان النخبة | مركز فحص السيارات الاحترافي",
        description:
          "تعرف على أمان النخبة، مركز فحص السيارات الرائد في الإمارات. مهمتنا ورؤيتنا وقيمنا. فنيون خبراء، تقنية متقدمة، والتزام بالشفافية.",
        keywords:
          "عن أمان النخبة، مركز فحص السيارات الإمارات، شركة فحص المركبات، خدمات فحص السيارات، خبراء فحص السيارات",
        ogTitle: "من نحن - أمان النخبة | مركز فحص السيارات الاحترافي",
        ogDescription:
          "تعرف على أمان النخبة، مركز فحص السيارات الرائد في الإمارات. فنيون خبراء، تقنية متقدمة، والتزام بالشفافية.",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          mainEntity: {
            "@type": "Organization",
            name: "أمان النخبة",
            description:
              "مركز فحص السيارات الاحترافي الذي يوفر خدمات فحص المركبات الشاملة في الإمارات.",
            url: `${BASE_URL}/about`,
            logo: `${BASE_URL}/logo.webp`,
          },
        },
      },
    },
    "/services": {
      en: {
        title: "Our Services - Car Inspection Packages | Aman Al Nukhba",
        description:
          "Comprehensive car inspection services in UAE. 200-point inspections, mobile car service, technical inspection packages, and expert tips. Book your inspection today!",
        keywords:
          "car inspection services, vehicle inspection packages, mobile car service, technical inspection, car service UAE, inspection plans, car maintenance",
        ogTitle: "Our Services - Car Inspection Packages | Aman Al Nukhba",
        ogDescription:
          "Comprehensive car inspection services in UAE. 200-point inspections, mobile car service, and expert technicians. Book your inspection today!",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Car Inspection Service",
          provider: {
            "@type": "Organization",
            name: "Aman Al Nukhba",
            url: `${BASE_URL}`,
          },
          areaServed: {
            "@type": "Country",
            name: "United Arab Emirates",
          },
          description:
            "Comprehensive 200-point car inspection service with AI-powered reports and expert technicians.",
        },
      },
      ar: {
        title: "خدماتنا - باقات فحص السيارات | أمان النخبة",
        description:
          "خدمات فحص السيارات الشاملة في الإمارات. فحص 200 نقطة، خدمة السيارات المتنقلة، باقات الفحص التقني، ونصائح الخبراء. احجز فحصك اليوم!",
        keywords:
          "خدمات فحص السيارات، باقات فحص المركبات، خدمة السيارات المتنقلة، الفحص التقني، خدمة السيارات الإمارات، خطط الفحص، صيانة السيارات",
        ogTitle: "خدماتنا - باقات فحص السيارات | أمان النخبة",
        ogDescription:
          "خدمات فحص السيارات الشاملة في الإمارات. فحص 200 نقطة، خدمة السيارات المتنقلة، وفنيون خبراء. احجز فحصك اليوم!",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "خدمة فحص السيارات",
          provider: {
            "@type": "Organization",
            name: "أمان النخبة",
            url: `${BASE_URL}`,
          },
          areaServed: {
            "@type": "Country",
            name: "الإمارات العربية المتحدة",
          },
          description:
            "خدمة فحص السيارات الشاملة 200 نقطة مع تقارير مدعومة بالذكاء الاصطناعي وفنيون خبراء.",
        },
      },
    },
    "/contact": {
      en: {
        title: "Contact Us - Aman Al Nukhba | Get in Touch",
        description:
          "Contact Aman Al Nukhba for professional car inspection services in UAE. Visit our center in Sharjah or call us. We're here to help!",
        keywords:
          "contact Aman Al Nukhba, car inspection contact, vehicle inspection UAE, car inspection Sharjah, book inspection",
        ogTitle: "Contact Us - Aman Al Nukhba | Get in Touch",
        ogDescription:
          "Contact Aman Al Nukhba for professional car inspection services in UAE. Visit our center in Sharjah or call us.",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          mainEntity: {
            "@type": "Organization",
            name: "Aman Al Nukhba",
            url: `${BASE_URL}/contact`,
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+971-6-535-6383",
              contactType: "Customer Service",
              areaServed: "AE",
              availableLanguage: ["en", "ar"],
            },
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "Al Weam Center - Opposite Souq Al Haraj - Showroom No. 8",
              addressLocality: "Al Ruqa Al Hamra",
              addressRegion: "Sharjah",
              addressCountry: "AE",
            },
          },
        },
      },
      ar: {
        title: "اتصل بنا - أمان النخبة | تواصل معنا",
        description:
          "اتصل بأمان النخبة للحصول على خدمات فحص السيارات الاحترافية في الإمارات. زر مركزنا في الشارقة أو اتصل بنا. نحن هنا لمساعدتك!",
        keywords:
          "اتصل بأمان النخبة، اتصال فحص السيارات، فحص المركبات الإمارات، فحص السيارات الشارقة، احجز فحص",
        ogTitle: "اتصل بنا - أمان النخبة | تواصل معنا",
        ogDescription:
          "اتصل بأمان النخبة للحصول على خدمات فحص السيارات الاحترافية في الإمارات. زر مركزنا في الشارقة أو اتصل بنا.",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          mainEntity: {
            "@type": "Organization",
            name: "أمان النخبة",
            url: `${BASE_URL}/contact`,
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+971-6-535-6383",
              contactType: "خدمة العملاء",
              areaServed: "AE",
              availableLanguage: ["en", "ar"],
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: "مركز الوئام - مقابل سوق الحراج - معرض رقم 8",
              addressLocality: "الرقة الحمراء",
              addressRegion: "الشارقة",
              addressCountry: "AE",
            },
          },
        },
      },
    },
    "/terms": {
      en: {
        title: "Terms of Service - Aman Al Nukhba",
        description:
          "Read the terms of service for Aman Al Nukhba car inspection services. Understand our policies, terms, and conditions.",
        keywords:
          "terms of service, car inspection terms, vehicle inspection policy",
        ogTitle: "Terms of Service - Aman Al Nukhba",
        ogDescription:
          "Read the terms of service for Aman Al Nukhba car inspection services.",
      },
      ar: {
        title: "شروط الخدمة - أمان النخبة",
        description:
          "اقرأ شروط الخدمة لخدمات فحص السيارات في أمان النخبة. افهم سياساتنا وشروطنا وأحكامنا.",
        keywords: "شروط الخدمة، شروط فحص السيارات، سياسة فحص المركبات",
        ogTitle: "شروط الخدمة - أمان النخبة",
        ogDescription: "اقرأ شروط الخدمة لخدمات فحص السيارات في أمان النخبة.",
      },
    },
  };

  return (
    seoData[pathname]?.[language] ||
    seoData[pathname]?.["en"] ||
    seoData["/"]?.[language] ||
    seoData["/"]?.["en"]
  );
};
