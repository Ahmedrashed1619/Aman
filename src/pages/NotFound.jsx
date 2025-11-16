import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <section className="w-full py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center">
            {/* 404 Number */}
            <div className="mb-6 sm:mb-8">
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-gray-900 leading-none">
                <span className="text-green-600">4</span>
                <span className="text-gray-300">0</span>
                <span className="text-green-600">4</span>
              </h1>
            </div>

            {/* Error Message */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
                {t("notFound.title")}
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 mx-auto leading-relaxed">
                {t("notFound.description")}
              </p>
            </div>

            {/* Illustration or Icon */}
            <div className="mb-8 sm:mb-10 md:mb-12 flex justify-center">
              <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 flex items-center justify-center">
                <svg
                  className="w-full h-full text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-green-600 text-white text-[12px] sm:text-sm md:text-base font-semibold rounded-lg hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 me-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                {t("notFound.goHome")}
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gray-900 text-white text-[12px] sm:text-sm md:text-base font-semibold rounded-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 me-2"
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
                {t("notFound.contactUs")}
              </Link>
            </div>

            {/* Quick Links */}
            <div className="mt-8 sm:mt-10 md:mt-12">
              <p className="text-sm sm:text-base font-bold text-gray-600 mb-4 sm:mb-6">
                {t("notFound.quickLinks")}
              </p>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                <Link
                  to="/about"
                  className="text-sm sm:text-base text-gray-700 hover:text-green-600 font-medium transition-colors duration-200"
                >
                  {t("nav.about")}
                </Link>
                <span className="text-gray-400">•</span>
                <Link
                  to="/services"
                  className="text-sm sm:text-base text-gray-700 hover:text-green-600 font-medium transition-colors duration-200"
                >
                  {t("nav.services")}
                </Link>
                <span className="text-gray-400">•</span>
                <Link
                  to="/contact"
                  className="text-sm sm:text-base text-gray-700 hover:text-green-600 font-medium transition-colors duration-200"
                >
                  {t("nav.contact")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
