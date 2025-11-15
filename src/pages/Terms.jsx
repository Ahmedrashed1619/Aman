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
            {/* Terms and Conditions List */}
            <div className="space-y-5 sm:space-y-6 md:space-y-7 xl:space-y-8">
              {[
                "The company is responsible only within the scope of the inspection and is not liable for any damages caused by misuse, poor vehicle condition, or vehicle height during inspection.",
                "The vehicle must be delivered in a proper technical condition suitable for inspection, with all underbody components securely installed.",
                "The client must not perform any action that may distract or endanger inspection staff.",
                "The company is not responsible for any damage occurring due to vehicle movement inside or outside the inspection zone.",
                "No additives, chemicals, or maintenance fluids may be used before or during inspection.",
                "Warranty does not cover issues caused by low oil levels, overheating, or misuse.",
                "Engine evaluation is based on the judgment of the inspection engineers using both human expertise and diagnostic systems.",
                "The company is not responsible for any damages caused by vehicle height or contact with electronic measuring systems.",
                "The client must review and approve the inspection terms before service begins.",
                "Warranty does not cover damages caused by misuse, negligence, or abnormal operating conditions.",
                "Rust, corrosion, and accident-related damages are not covered under responsibility.",
                "Additional systems such as air suspension, hydraulics, turbo, exhaust, or modified automatic gearboxes are not included unless specifically requested.",
                "Warranty does not include painting or external body repairs.",
                "The center reserves the right to stop the inspection if the client interferes or creates unsafe conditions.",
                "The company is not responsible for issues caused by previous accidents, structural repairs, rust, or hidden defects.",
                "Warranty does not include electrical systems, batteries, computers, ECUs, A/C systems, or hydraulic systems.",
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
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
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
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
