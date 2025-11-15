const About = () => {
  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
              <span className="text-green-600">About </span>
              <span className="text-gray-900">Us</span>
            </h1>
          </div>

          {/* Who We Are Section */}
          <div className="mb-10 sm:mb-12 md:mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                  <img
                    src="/about.webp"
                    alt="About Aman - Vehicle Inspection Center"
                    className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] object-cover rounded-lg"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="order-1 lg:order-2">
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600 mb-4 sm:mb-6">
                  Who We Are
                </h4>
                <div className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                  <p>
                    <strong>Aman Al Nukhba</strong> is an advanced vehicle
                    inspection center located in Sharjah, specializing in
                    high-accuracy automotive diagnostics using the latest
                    technologies and AI-powered systems.
                  </p>
                  <p>
                    We provide transparent, precise reports that help
                    individuals, traders, and companies make confident decisions
                    before buying or selling any vehicle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-4 sm:mb-6">
              Our Vision
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mx-auto max-w-4xl">
              To be the most trusted and technologically advanced vehicle
              inspection center in the UAE.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600 mb-4 sm:mb-6">
                Our Mission
              </h4>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                To deliver accurate, comprehensive inspection services for all
                types of vehicles, with clear explanations that help every
                client understand their car's condition thoroughly.
              </p>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                <img
                  src="/mission.webp"
                  alt="Our Mission - Car inspector at work"
                  className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16 mb-6 md:mb-8">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-green-600 mb-3 sm:mb-4 md:mb-5 lg:mb-6 leading-tight">
              Our Values
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {[
              {
                name: "Integrity",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 512 512"
                  >
                    <path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256 256-114.6 256-256S397.4 0 256 0zm0 464c-114.7 0-208-93.31-208-208S141.3 48 256 48s208 93.31 208 208-93.3 208-208 208zm101.2-262.7c-12.5-12.5-32.75-12.5-45.25 0L256 265.8l-55.95-55.95c-12.5-12.5-32.75-12.5-45.25 0s-12.5 32.75 0 45.25l78.6 78.6c12.5 12.5 32.75 12.5 45.25 0l123.1-123.1c12.5-12.5 12.5-32.75 0-45.25z" />
                  </svg>
                ),
              },
              {
                name: "Transparency",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 576 512"
                  >
                    <path d="M288 32C129.1 32 0 161.1 0 320c0 160.9 129.1 288 288 288s288-127.1 288-288C576 161.1 446.9 32 288 32zm0 512c-105.9 0-192-86.1-192-192S182.1 160 288 160s192 86.1 192 192S393.9 544 288 544zm0-320c-17.67 0-32 14.33-32 32s14.33 32 32 32 32-14.33 32-32S305.7 224 288 224zM288 384c-17.67 0-32-14.33-32-32V288c0-17.67 14.33-32 32-32s32 14.33 32 32v64C320 369.7 305.7 384 288 384z" />
                  </svg>
                ),
              },
              {
                name: "Accuracy",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 512 512"
                  >
                    <path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256 256-114.6 256-256S397.4 0 256 0zm0 464c-114.7 0-208-93.31-208-208S141.3 48 256 48s208 93.31 208 208-93.3 208-208 208zm101.2-262.7c-12.5-12.5-32.75-12.5-45.25 0L256 265.8l-55.95-55.95c-12.5-12.5-32.75-12.5-45.25 0s-12.5 32.75 0 45.25l78.6 78.6c12.5 12.5 32.75 12.5 45.25 0l123.1-123.1c12.5-12.5 12.5-32.75 0-45.25z" />
                  </svg>
                ),
              },
              {
                name: "Speed & Efficiency",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 512 512"
                  >
                    <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.2-2.3-4.9-6-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z" />
                  </svg>
                ),
              },
              {
                name: "High Quality",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 512 512"
                  >
                    <path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z" />
                  </svg>
                ),
              },
            ].map((value, index) => (
              <div
                key={value.name}
                className="group bg-white p-3 sm:p-4 md:p-5 lg:p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-green-300 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-3 sm:mb-4 md:mb-5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                      {value.icon}
                    </div>
                    <div className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 w-4 h-4 sm:w-5 sm:h-5 bg-green-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 512 512"
                      >
                        <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
                      </svg>
                    </div>
                  </div>
                  <h4 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300 leading-tight">
                    {value.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
