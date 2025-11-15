const Terms = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-5 leading-tight">
              <span className="text-green-600">Terms and </span>
              <span className="text-gray-900">Conditions</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Please read these terms carefully before using our services
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sm:p-8 md:p-10 lg:p-12">
            {/* Section 1 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    1
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Introduction
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ml-14 sm:ml-16">
                Welcome to <strong>Aman Al Nukhba</strong>. These Terms and
                Conditions govern your use of our services. By accessing or
                using our services, you agree to comply with these terms.
              </p>
            </div>

            {/* Section 2 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    2
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Services Offered
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-5 ml-14 sm:ml-16">
                <strong>Aman Al Nukhba</strong> provides vehicle inspection
                services to help you make informed decisions before purchasing
                or exporting vehicles. Our services include:
              </p>
              <ul className="space-y-3 sm:space-y-4 ml-14 sm:ml-16">
                {[
                  "Pre-purchase vehicle inspections",
                  "Export vehicle inspections",
                  "Detailed inspection reports",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 mr-3 mt-1">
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
            </div>

            {/* Section 3 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    3
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Payments
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ml-14 sm:ml-16">
                All payments for services must be made upfront. We accept
                payments via credit/debit cards, bank transfers, or other
                payment methods as indicated on our platform. Taxes and
                additional fees may apply.
              </p>
            </div>

            {/* Section 4 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    4
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Cancellation and Refund Policy
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ml-14 sm:ml-16">
                Refunds are only available for cancellations made 24 hours prior
                to the scheduled inspection time. No refunds will be provided
                for cancellations made within 24 hours of the appointment.
              </p>
            </div>

            {/* Section 5 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    5
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Accuracy of Information
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ml-14 sm:ml-16">
                While we strive to provide accurate inspection reports, we
                cannot guarantee complete accuracy due to varying conditions and
                accessibility of vehicles.
              </p>
            </div>

            {/* Section 6 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    6
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Limitation of Liability
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ml-14 sm:ml-16">
                <strong>Aman Al Nukhba</strong> shall not be held liable for any
                indirect, incidental, or consequential damages arising from the
                use of our services. Our liability is limited to the amount paid
                for the specific service.
              </p>
            </div>

            {/* Section 7 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    7
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Privacy Policy
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ml-14 sm:ml-16">
                Your personal information is handled in accordance with our
                Privacy Policy. By using our services, you consent to the
                collection and use of your information as outlined in our
                Privacy Policy.
              </p>
            </div>

            {/* Section 8 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    8
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Changes to Terms
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ml-14 sm:ml-16">
                We reserve the right to update or modify these Terms and
                Conditions at any time. Any changes will be communicated through
                our website or other channels.
              </p>
            </div>

            {/* Section 9 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    9
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Governing Law
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ml-14 sm:ml-16">
                These Terms and Conditions are governed by the laws of the
                United Arab Emirates. Any disputes shall be resolved in
                accordance with UAE law.
              </p>
            </div>

            {/* Section 10 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    10
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Contact Us
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-5 ml-14 sm:ml-16">
                If you have any questions about these Terms and Conditions,
                please contact us at:
              </p>
              <ul className="space-y-3 sm:space-y-4 ml-14 sm:ml-16">
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mr-3 flex-shrink-0"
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
                    href="mailto:Amanalnukhba@gmail.com"
                    className="text-sm sm:text-base md:text-lg text-green-600 hover:text-green-700 font-medium transition-colors duration-300"
                  >
                    Amanalnukhba@gmail.com
                  </a>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mr-3 flex-shrink-0"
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
                    href="tel:+97165356383"
                    className="text-sm sm:text-base md:text-lg text-green-600 hover:text-green-700 font-medium transition-colors duration-300"
                  >
                    (06) 535 6383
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
