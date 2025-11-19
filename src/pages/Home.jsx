import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const Home = () => {
  const { t } = useLanguage();

  const features = [
    t("home.hero.features.feature1"),
    t("home.hero.features.feature2"),
    t("home.hero.features.feature3"),
    t("home.hero.features.feature4"),
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Left Section - Text Content */}
            <div className="order-2 lg:order-1 flex flex-col justify-center">
              {/* Main Headline */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-5 md:mb-6 leading-tight">
                {t("home.hero.title")}{" "}
                <span className="text-green-600">
                  {t("home.hero.titleHighlight")}
                </span>{" "}
                {t("home.hero.titleEnd")}
              </h1>

              {/* Sub-headline */}
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 mb-6 sm:mb-7 md:mb-8 leading-relaxed">
                <span className="font-semibold">{t("home.hero.subtitle")}</span>{" "}
                {t("home.hero.description")}
              </p>

              {/* Features List */}
              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-7 md:mb-8">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 me-2 sm:me-3 mt-0.5 sm:mt-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                        viewBox="0 0 475 475"
                      >
                        <title>check-svg</title>
                        <path
                          className="fill-current"
                          d="M396.3 257.1q-1.7-0.9-3.4-0.9-3.8 0-6.6 2.9l-18.3 18.3q-2.6 2.5-2.6 6.2v72.6q0.1 18.8-13.4 32.2-13.4 13.4-32.2 13.4h-237.6q-18.8 0-32.2-13.4-13.5-13.4-13.5-32.2v-237.6q0-18.8 13.5-32.2 13.4-13.5 32.2-13.5h237.6q6.3 0 12.8 1.8 1.7 0.5 2.6 0.5 3.7 0 6.5-2.8l14-14q3.5-3.4 2.6-8.3-0.9-4.6-5.1-6.6-15.4-7.1-33.4-7.1h-237.6q-33.9 0-58.1 24.1-24.1 24.2-24.1 58.1v237.6q0 33.9 24.1 58.1 24.2 24.1 58.1 24.1h237.6q33.9 0 58.1-24.1 24.1-24.2 24.1-58.1v-90.8q0-6-5.7-8.3z"
                        />
                        <path
                          className="fill-current text-green-600"
                          d="M467.9 93.2l-31.4-31.4q-6.8-6.8-16.2-6.8-9.5 0-16.3 6.8l-184.7 184.7-75.1-75.1q-6.9-6.8-16.3-6.8-9.4 0-16.3 6.8l-31.4 31.4q-6.8 6.9-6.8 16.3 0 9.4 6.8 16.3l122.8 122.8q6.8 6.8 16.3 6.8 9.4 0 16.2-6.8l232.4-232.4q6.9-6.9 6.9-16.3 0-9.4-6.9-16.3z"
                        />
                      </svg>
                    </span>
                    <span className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-4 sm:px-5 md:px-6 py-3 sm:py-4 bg-gray-900 text-white text-xs sm:text-sm md:text-base font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 me-2 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="uppercase tracking-wide text-center">
                    {t("home.hero.cta")}
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Section - Car Image */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative w-full h-full">
                {/* Car Image Container */}
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <img
                    src="/hero_banner.webp"
                    alt="Car Inspection Service - White SUV with inspection points"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome to Aman Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.welcome.title")}{" "}
              <span className="text-green-600">
                {t("home.welcome.titleHighlight")}
              </span>{" "}
              {t("home.welcome.subtitle")}
            </h2>
          </div>

          <div className="mx-auto">
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed mb-6 sm:mb-8 text-center">
              {t("services.professionalService.at")} <strong>{t("services.professionalService.amanalnukhba")}</strong>, {t("home.welcome.description1")}
            </p>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed text-center">
              {t("home.welcome.description2")}
            </p>
          </div>
        </div>
      </section>

      {/* Why Pre-Purchase Inspection Important Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
              {t("home.whyImportant.title")}{" "}
              <span className="text-gray-900">
                {t("home.whyImportant.titleHighlight")}
              </span>{" "}
              {t("home.whyImportant.titleEnd")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/avoid.webp"
                    alt={t("home.whyImportant.card1.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.whyImportant.card1.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("home.whyImportant.card1.description")}
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/negotiate.webp"
                    alt={t("home.whyImportant.card2.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.whyImportant.card2.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("home.whyImportant.card2.description")}
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/confidence.webp"
                    alt={t("home.whyImportant.card3.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.whyImportant.card3.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("home.whyImportant.card3.description")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Simple Steps Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.threeSteps.title")}{" "}
              <span className="text-green-600">
                {t("home.threeSteps.titleHighlight")}
              </span>{" "}
              {t("home.threeSteps.titleEnd")}
            </h2>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
              {/* Step 1 */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/step1.webp"
                    alt={t("home.threeSteps.step1.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {t("home.threeSteps.step1.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {t("home.threeSteps.step1.description")}
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/step2.webp"
                    alt={t("home.threeSteps.step2.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {t("home.threeSteps.step2.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {t("home.threeSteps.step2.description")}
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/step3.webp"
                    alt={t("home.threeSteps.step3.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {t("home.threeSteps.step3.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {t("home.threeSteps.step3.description")}
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mt-10 sm:mt-12 md:mt-16">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gray-900 text-white text-sm sm:text-base md:text-lg font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 me-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span className="uppercase tracking-wide">
                  {t("home.threeSteps.cta")}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Partner Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 sm:mb-10 leading-tight">
              {t("home.trustedPartner.title")}{" "}
              <span className="text-green-600">
                {t("home.trustedPartner.titleHighlight")}
              </span>{" "}
              {t("home.trustedPartner.titleEnd")}
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed text-left sm:text-center">
              {t("home.trustedPartner.description")} {t("services.professionalService.at")} <strong>{t("services.professionalService.amanalnukhba")}</strong>, {t("home.trustedPartner.description2")}
            </p>
          </div>
        </div>
      </section>

      {/* What is Pre-Purchase Inspection Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.whatIsPPI.title")}{" "}
              <span className="text-green-600">
                {t("home.whatIsPPI.titleHighlight")}
              </span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              {t("home.whatIsPPI.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                <img
                  src="/group.webp"
                  alt="Car inspection service"
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            {/* List and Text */}
            <div className="order-1 lg:order-2">
              <ul className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
                {[
                  t("home.whatIsPPI.items.item1"),
                  t("home.whatIsPPI.items.item2"),
                  t("home.whatIsPPI.items.item3"),
                  t("home.whatIsPPI.items.item4"),
                  t("home.whatIsPPI.items.item5"),
                  t("home.whatIsPPI.items.item6"),
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 me-3 mt-1">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 512 512"
                      >
                        <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
                      </svg>
                    </span>
                    <span className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                {t("home.whatIsPPI.conclusion")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Aman Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.whyChoose.title")}{" "}
              <span className="text-green-600">
                {t("home.whyChoose.titleHighlight")}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[450px] rounded-lg overflow-hidden">
                <img
                  // src="/imgi2.webp"
                  src="/image7.jpeg"
                  alt="Car inspection service"
                  className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] max-h-[500px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            {/* List */}
            <div className="order-1 lg:order-2">
              <ul className="space-y-3 sm:space-y-4">
                {[
                  {
                    title: t("home.whyChoose.item1.title"),
                    text: t("home.whyChoose.item1.text"),
                  },
                  {
                    title: t("home.whyChoose.item2.title"),
                    text: t("home.whyChoose.item2.text"),
                  },
                  {
                    title: t("home.whyChoose.item3.title"),
                    text: t("home.whyChoose.item3.text"),
                  },
                  {
                    title: t("home.whyChoose.item4.title"),
                    text: t("home.whyChoose.item4.text"),
                  },
                  {
                    title: t("home.whyChoose.item5.title"),
                    text: t("home.whyChoose.item5.text"),
                  },
                  {
                    title: t("home.whyChoose.item6.title"),
                    text: t("home.whyChoose.item6.text"),
                  },
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 me-3 mt-1">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 512 512"
                      >
                        <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
                      </svg>
                    </span>
                    <div>
                      <span className="text-sm sm:text-base md:text-lg font-semibold text-gray-900">
                        {item.title}
                      </span>
                      <span className="text-sm sm:text-base md:text-lg text-gray-700">
                        {" "}
                        – {item.text}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Main Services Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.mainServices.title")}{" "}
              <span className="text-green-600">
                {t("home.mainServices.titleHighlight")}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: t("home.mainServices.service1.title"),
                description: t("home.mainServices.service1.description"),
              },
              {
                title: t("home.mainServices.service2.title"),
                description: t("home.mainServices.service2.description"),
              },
              {
                title: t("home.mainServices.service3.title"),
                description: t("home.mainServices.service3.description"),
              },
              {
                title: t("home.mainServices.service4.title"),
                description: t("home.mainServices.service4.description"),
              },
              {
                title: t("home.mainServices.service5.title"),
                description: t("home.mainServices.service5.description"),
              },
              {
                title: t("home.mainServices.service6.title"),
                description: t("home.mainServices.service6.description"),
              },
              {
                title: t("home.mainServices.service7.title"),
                description: t("home.mainServices.service7.description"),
              },
              {
                title: t("home.mainServices.service8.title"),
                description: t("home.mainServices.service8.description"),
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300"
              >
                <div className="flex flex-col">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                    <span className="me-2 flex-shrink-0 mt-1">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                      </svg>
                    </span>
                    <span>{service.title}</span>
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Car Inspection Service Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.mobileInspection.title")}{" "}
              <span className="text-green-600">
                {t("home.mobileInspection.titleHighlight")}
              </span>{" "}
              {t("home.mobileInspection.titleEnd")}
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              {t("home.mobileInspection.description")}
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
              {/* Convenient */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/convenience.webp"
                    alt={t("home.mobileInspection.features.feature1.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {t("home.mobileInspection.features.feature1.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {t("home.mobileInspection.features.feature1.description")}
                </p>
              </div>

              {/* Comprehensive Check */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/execution.webp"
                    alt={t("home.mobileInspection.features.feature2.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {t("home.mobileInspection.features.feature2.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {t("home.mobileInspection.features.feature2.description")}
                </p>
              </div>

              {/* Fast Service */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/service-delivery.webp"
                    alt={t("home.mobileInspection.features.feature3.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {t("home.mobileInspection.features.feature3.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {t("home.mobileInspection.features.feature3.description")}
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mt-10 sm:mt-12 md:mt-16">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gray-900 text-white text-sm sm:text-base md:text-lg font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 me-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span className="uppercase tracking-wide">
                  {t("home.mobileInspection.cta")}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Book Car PPI Service Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.bookPPI.title")}{" "}
              <span className="text-green-600">
                {t("home.bookPPI.titleHighlight")}
              </span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              {t("home.bookPPI.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <img
                  // src="/imgi1.webp"
                  src="/image10.jpeg"
                  alt="Car inspection service"
                  className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] max-h-[500px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            {/* List */}
            <div className="order-1 lg:order-2">
              <ul className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
                {[
                  t("home.bookPPI.steps.step1"),
                  t("home.bookPPI.steps.step2"),
                  t("home.bookPPI.steps.step3"),
                  t("home.bookPPI.steps.step4"),
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 me-3 mt-1">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 512 512"
                      >
                        <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
                      </svg>
                    </span>
                    <span className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                {t("services.comprehensiveService.with")} <strong>{t("services.professionalService.amanalnukhba")}</strong>, {t("home.bookPPI.conclusion")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Mobile Car Inspections Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
              {t("home.benefits.title")}{" "}
              <span className="text-gray-900">
                {t("home.benefits.titleHighlight")}
              </span>{" "}
              {t("home.benefits.titleEnd")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {/* Card 1 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/save-time.webp"
                    alt={t("home.benefits.card1.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.benefits.card1.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {t("home.benefits.card1.description")}
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/auditor.webp"
                    alt={t("home.benefits.card2.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.benefits.card2.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("home.benefits.card2.description")}
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/decision-making.webp"
                    alt={t("home.benefits.card3.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.benefits.card3.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("home.benefits.card3.description")}
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/save-money.webp"
                    alt={t("home.benefits.card4.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.benefits.card4.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("home.benefits.card4.description")}
                </p>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 sm:col-span-2 md:col-span-1">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/Untitled-design1.webp"
                    alt={t("home.benefits.card5.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.benefits.card5.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("home.benefits.card5.description")}
                </p>
              </div>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 sm:col-span-2 md:col-span-1">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/Untitled-design2.webp"
                    alt={t("home.benefits.card6.title")}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {t("home.benefits.card6.title")}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("home.benefits.card6.description")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Does Pre-Purchase Car Inspection Work Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.howItWorks.title")}{" "}
              <span className="text-green-600">
                {t("home.howItWorks.titleHighlight")}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <div className="space-y-4 sm:space-y-5">
                {[
                  {
                    title: t("home.howItWorks.step1.title"),
                    text: t("home.howItWorks.step1.text"),
                  },
                  {
                    title: t("home.howItWorks.step2.title"),
                    text: t("home.howItWorks.step2.text"),
                  },
                  {
                    title: t("home.howItWorks.step3.title"),
                    text: t("home.howItWorks.step3.text"),
                  },
                  {
                    title: t("home.howItWorks.step4.title"),
                    text: t("home.howItWorks.step4.text"),
                  },
                ].map((item, index) => (
                  <div key={index}>
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                      – {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <img
                  // src="/imgi2.webp"
                  src="/image11.jpeg"
                  alt="Car inspection service"
                  className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] max-h-[450px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas We Serve Section */}
      {/* <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("home.areasWeServe.title")}{" "}
              <span className="text-green-600">
                {t("home.areasWeServe.titleHighlight")}
              </span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              {t("home.areasWeServe.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">

            <div className="order-2 lg:order-1">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                <img
                  src="/view.webp"
                  alt="Car inspection service"
                  className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <ul className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
                {[
                  t("home.areasWeServe.areas.area1"),
                  t("home.areasWeServe.areas.area2"),
                  t("home.areasWeServe.areas.area3"),
                  t("home.areasWeServe.areas.area4"),
                  t("home.areasWeServe.areas.area5"),
                  t("home.areasWeServe.areas.area6"),
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 me-3 mt-1">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 512 512"
                      >
                        <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
                      </svg>
                    </span>
                    <span className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                {t("home.areasWeServe.conclusion")} <strong>{t("services.professionalService.amanalnukhba")}</strong> {t("home.areasWeServe.conclusion2")}
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Book Your Pre-Purchase Car Inspection Today Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
              {t("home.bookToday.title")}{" "}
              <span className="text-green-600">
                {t("home.bookToday.titleHighlight")}
              </span>{" "}
              {t("home.bookToday.titleEnd")}
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed mb-8 sm:mb-10">
              {t("home.bookToday.description")} <strong>{t("services.professionalService.amanalnukhba")}</strong> {t("home.bookToday.description2")}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gray-900 text-white text-sm sm:text-base md:text-lg font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span className="uppercase tracking-wide">
                {t("home.bookToday.cta")}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
