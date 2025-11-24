import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-5 leading-tight">
              <span className="text-green-600">{t("contact.title")} </span>
              <span className="text-gray-900">
                {t("contact.titleHighlight")}
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              {t("contact.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 mb-6 sm:mb-8">
            {/* Google Map */}
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white flex items-center">
                  <svg
                    className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 me-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {t("contact.location")}
                </h2>
              </div>
              <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] relative">
                <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-transparent pointer-events-none z-10"></div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3605.610888960841!2d55.477090878448955!3d25.350834967757923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f58a4cdb4229d%3A0xf7eacc681a7378c8!2z2LPZiNmCINin2YTYrdix2KfYrCDZhNmE2LPZitin2LHYp9iqINin2YTYtNin2LHZgtip!5e0!3m2!1sen!2seg!4v1763064448117!5m2!1sen!2seg"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={t("contact.location")}
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 sm:space-y-7 md:space-y-8">
              <div className="bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                  <div className="w-1 h-8 sm:h-10 bg-gradient-to-b from-green-600 to-green-700 rounded-full me-3"></div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                    {t("contact.contactInfo")}
                  </h2>
                </div>
                <div className="space-y-4 sm:space-y-5 md:space-y-6">
                  <div className="flex items-start group hover:bg-green-50 p-3 sm:p-4 rounded-lg transition-all duration-300 cursor-pointer">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center me-3 sm:me-4 flex-shrink-0 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                      <svg
                        className="w-6 h-6 sm:w-7 sm:h-7 text-white"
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
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 sm:mb-2 group-hover:text-green-600 transition-colors duration-300">
                        {t("contact.email")}
                      </h3>
                      <a
                        href="mailto:Amanalnukhba@gmail.com"
                        className="block text-sm sm:text-base font-medium text-gray-600 hover:text-green-600 transition-colors duration-300"
                      >
                        {t("common.email")}
                      </a>
                      {/* <a
                      href="mailto:support@aman.com"
                      className="block text-sm sm:text-base text-gray-600 hover:text-green-600 transition-colors duration-300"
                    >
                      support@aman.com
                    </a> */}
                    </div>
                  </div>

                  <div className="flex items-start group hover:bg-green-50 p-3 sm:p-4 rounded-lg transition-all duration-300 cursor-pointer">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center me-3 sm:me-4 flex-shrink-0 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                      <svg
                        className="w-6 h-6 sm:w-7 sm:h-7 text-white"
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
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 sm:mb-2 group-hover:text-green-600 transition-colors duration-300">
                        {t("contact.phone")}
                      </h3>
                      <a
                        href="tel:+971065356383"
                        className="mb-2 block text-sm sm:text-base font-medium text-gray-600 hover:text-green-600 transition-colors duration-300"
                      >
                        <span dir="ltr">{t("common.phone")}</span>
                      </a>
                      <a
                        href="tel:+971555000315"
                        className="block text-sm sm:text-base font-medium text-gray-600 hover:text-green-600 transition-colors duration-300"
                      >
                        <span dir="ltr">{t("common.phone2")}</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start group hover:bg-green-50 p-3 sm:p-4 rounded-lg transition-all duration-300 cursor-pointer">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center me-3 sm:me-4 flex-shrink-0 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                      <svg
                        className="w-6 h-6 sm:w-7 sm:h-7 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 sm:mb-2 group-hover:text-green-600 transition-colors duration-300">
                        {t("contact.address")}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-gray-600">
                        {t("common.address")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 via-green-50/50 to-white p-4 sm:p-6 md:p-8 rounded-xl shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-3 shadow-lg">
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
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                    {t("contact.workingHours.title")}
                  </h3>
                </div>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full me-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-base text-gray-700 font-medium">
                      {t("contact.workingHours.weekdays")}{" "}
                      <span className="text-green-600 font-semibold">
                        {t("contact.workingHours.weekdaysTime")}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full me-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-base text-gray-700 font-medium">
                      {t("contact.workingHours.friday")}{" "}
                      <span className="text-green-600 font-semibold">
                        {t("contact.workingHours.fridayTime")}
                      </span>
                    </p>
                  </div>
                  {/* <div className="flex items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="w-2 h-2 bg-gray-400 rounded-full me-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-base text-gray-700 font-medium">
                      Saturday: <span className="text-gray-500">Closed</span>
                    </p>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
