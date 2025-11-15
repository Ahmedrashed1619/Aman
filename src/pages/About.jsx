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

          {/* Our Story Section */}
          <div className="mb-4 sm:mb-6 md:mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                  <img
                    src="/about.webp"
                    alt="About Aman - Modern office buildings"
                    className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] object-cover rounded-lg"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="order-1 lg:order-2">
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600 mb-4 sm:mb-6">
                  Our Story
                </h4>
                <div className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                  <p>
                    <strong>Aman Al Nukhba</strong> was established by NubiaCars
                    FZCO, a renowned entity with extensive experience in
                    exporting new and used vehicles worldwide. With two
                    operational offices, we have built a reputation for
                    excellence in quality control, a critical component in
                    fulfilling our clients' requirements.
                  </p>
                  <p>
                    Leveraging our expertise, <strong>Aman Al Nukhba</strong>{" "}
                    aims to assist individuals across Dubai and globally in
                    acquiring vehicles that are free from fraud, scams, and
                    non-GCC specifications. Our commitment is to ensure
                    transparency and trust in every vehicle transaction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-gray-100 rounded-lg py-6 sm:py-8 md:py-12 lg:py-16 mb-4 sm:mb-6 md:mb-8">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-4 sm:mb-6">
              Vision
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mx-auto">
              At <strong>Aman Al Nukhba</strong>, our vision is to empower
              individuals in Dubai and worldwide to make informed car-buying
              decisions by providing transparent, reliable, and mobile vehicle
              inspections, ensuring every purchase is free from fraud and meets
              the highest quality standards.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16 mb-4 sm:mb-6 md:mb-8">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600 mb-4 sm:mb-6">
                Our Mission
              </h4>
              <div className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                <p>
                  At <strong>Aman Al Nukhba</strong>, our mission is to provide
                  meticulous vehicle inspections that cover a broad spectrum of
                  critical assessments. We strive to be the trusted choice for
                  individuals, dealerships, and businesses seeking transparency
                  and confidence in their vehicle transactions.
                </p>
                <p>
                  We are dedicated to delivering mobile inspection reports that
                  enable informed decision-making, fostering trust between
                  buyers and sellers.
                </p>
              </div>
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
    </div>
  );
};

export default About;
