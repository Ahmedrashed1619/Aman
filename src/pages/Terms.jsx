import { useLanguage } from "../context/LanguageContext";

const Terms = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-5 leading-tight">
              <span className="text-green-600">{t("terms.title")} </span>
              <span className="text-gray-900">{t("terms.titleHighlight")}</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              {t("terms.subtitle")}
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sm:p-8 md:p-10 lg:p-12">
            {/* Terms and Conditions List */}
            <div className="space-y-5 sm:space-y-6 md:space-y-7 xl:space-y-8">
              {[
                t("terms.terms.term1"),
                t("terms.terms.term2"),
                t("terms.terms.term3"),
                t("terms.terms.term4"),
                t("terms.terms.term5"),
                t("terms.terms.term6"),
                t("terms.terms.term7"),
                t("terms.terms.term8"),
                t("terms.terms.term9"),
                t("terms.terms.term10"),
                t("terms.terms.term11"),
                t("terms.terms.term12"),
                t("terms.terms.term13"),
                t("terms.terms.term14"),
                t("terms.terms.term15"),
                t("terms.terms.term16"),
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                    <span className="text-white font-bold text-lg sm:text-xl">
                      {index + 1}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed pt-2 flex-1">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Contact Us Section */}
            <div className="mt-12 sm:mt-16 md:mt-20 pt-8 sm:pt-10 md:pt-12 border-t border-gray-200">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  {t("terms.contactUs.title")}
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-5 ms-14 sm:ms-16">
                {t("terms.contactUs.description")}
              </p>
              <ul className="space-y-3 sm:space-y-4 ms-14 sm:ms-16">
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 me-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <a
                    href="mailto:Info@amanalnukhba.com"
                    className="text-sm sm:text-base md:text-lg text-green-600 hover:text-green-700 font-medium transition-colors duration-300"
                  >
                    {t("common.email")}
                  </a>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 me-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <a
                    href="tel:+971555000315"
                    className="text-sm sm:text-base md:text-lg text-green-600 hover:text-green-700 font-medium transition-colors duration-300"
                    dir="ltr"
                  >
                    {t("common.phone2")}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
