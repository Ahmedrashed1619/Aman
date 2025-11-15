const Privacy = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-5 leading-tight">
              <span className="text-green-600">Privacy </span>
              <span className="text-gray-900">Policy</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Your privacy is important to us. Please read this policy
              carefully.
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sm:p-8 md:p-10 lg:p-12">
            {/* Introduction */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                Welcome to <strong>Aman Al Nukhba</strong>! Your privacy is
                important to us. This Privacy Policy explains how we collect,
                use, and protect your personal information when you use our
                website and services.
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    1
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Information We Collect
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-5 ms-14 sm:ms-16">
                We may collect the following types of information:
              </p>
              <ul className="space-y-3 sm:space-y-4 ms-14 sm:ms-16">
                {[
                  {
                    title: "Personal Information:",
                    text: "Name, email address, phone number, billing information, and other details you provide when using our services.",
                  },
                  {
                    title: "Usage Data:",
                    text: "Information about how you interact with our website, including IP address, browser type, pages visited, and time spent on the site.",
                  },
                  {
                    title: "Cookies:",
                    text: "Small data files stored on your device to enhance your browsing experience. You can manage cookies in your browser settings.",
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
                    <span className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                      <strong className="font-semibold text-gray-900">
                        {item.title}
                      </strong>{" "}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 2 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    2
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  How We Use Your Information
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-5 ms-14 sm:ms-16">
                Your information is used for the following purposes:
              </p>
              <ul className="space-y-3 sm:space-y-4 ms-14 sm:ms-16">
                {[
                  "To provide and improve our services.",
                  "To process payments and manage subscriptions.",
                  "To send notifications, updates, and promotional materials.",
                  "To respond to inquiries and provide customer support.",
                  "To comply with legal obligations.",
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
            </div>

            {/* Section 3 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    3
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Sharing Your Information
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-5 ms-14 sm:ms-16">
                We do not sell your personal information. However, we may share
                your information with:
              </p>
              <ul className="space-y-3 sm:space-y-4 ms-14 sm:ms-16">
                {[
                  "Service providers who assist in operating our business, such as payment processors or hosting providers.",
                  "Legal authorities if required by law or to protect our legal rights.",
                  "Third parties with your consent.",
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
            </div>

            {/* Section 4 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    4
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Data Security
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ms-14 sm:ms-16">
                We implement industry-standard security measures to protect your
                data. However, no method of transmission over the Internet or
                electronic storage is completely secure, and we cannot guarantee
                absolute security.
              </p>
            </div>

            {/* Section 5 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    5
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Your Rights
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-5 ms-14 sm:ms-16">
                You have the right to:
              </p>
              <ul className="space-y-3 sm:space-y-4 ms-14 sm:ms-16">
                {[
                  "Access the personal information we hold about you.",
                  "Request corrections to your personal information.",
                  "Request deletion of your personal information.",
                  "Opt-out of marketing communications.",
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
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mt-4 sm:mt-5 ms-14 sm:ms-16">
                To exercise these rights, please contact us at{" "}
                <a
                  href="mailto:Amanalnukhba@gmail.com"
                  className="text-gray-700 hover:text-gray-900 font-semibold hover:underline transition-colors duration-300"
                >
                  Amanalnukhba@gmail.com
                </a>
                .
              </p>
            </div>

            {/* Section 6 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    6
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Third-Party Links
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ms-14 sm:ms-16">
                Our website may contain links to third-party websites. We are
                not responsible for the privacy practices or content of those
                sites. Please review their privacy policies before providing any
                information.
              </p>
            </div>

            {/* Section 7 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    7
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Changes to This Privacy Policy
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed ms-14 sm:ms-16">
                We may update this Privacy Policy from time to time. Any changes
                will be posted on this page with the updated effective date.
                Your continued use of our services constitutes your acceptance
                of the revised policy.
              </p>
            </div>

            {/* Section 8 */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-start mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center me-4 flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    8
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 pt-2">
                  Contact Us
                </h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-5 ms-14 sm:ms-16">
                If you have any questions about this Privacy Policy or how we
                handle your information, please contact us:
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
                    href="mailto:Amanalnukhba@gmail.com"
                    className="text-sm sm:text-base md:text-lg text-green-600 hover:text-green-700 font-medium transition-colors duration-300"
                  >
                    Amanalnukhba@gmail.com
                  </a>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 me-3 mt-1 flex-shrink-0"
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
                  <span className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                    Address: Sharjah - Al Ruqa Al Hamra - Al Weam Center -
                    Opposite Souq Al Haraj - Shop No. 8
                  </span>
                </li>
              </ul>
            </div>

            {/* Thank You Message */}
            <div className="mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed text-center font-semibold">
                Thank you for trusting{" "}
                <span className="text-green-600 font-bold">Aman Al Nukhba</span>{" "}
                !
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
