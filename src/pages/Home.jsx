import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    "200-Point Pre-Purchase Inspection",
    "Doorstep Inspection at Seller's Location",
    "Dedicated Manager for Every Inspection",
    "AI-powered report conversation feature",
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
                Get Any Car{" "}
                <span className="text-green-600">Inspected Without</span>{" "}
                Leaving Home
              </h1>

              {/* Sub-headline */}
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 mb-6 sm:mb-7 md:mb-8 leading-relaxed">
                <span className="font-semibold">
                  Buying a Used/New Car in the UAE?
                </span>{" "}
                Buy it risk-free with our expert Pre-Purchase Inspection (PPI)
                service at your Doorstep.
              </p>

              {/* Features List */}
              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-7 md:mb-8">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 mr-2 sm:mr-3 mt-0.5 sm:mt-1">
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
                    className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0"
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
                    Check Our Inspection Plans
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
              Welcome to <span className="text-green-600">Aman Al Nukhba</span>{" "}
              – Comprehensive Vehicle Inspection Center
            </h2>
          </div>

          <div className="mx-auto">
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed mb-6 sm:mb-8 text-center">
              At <strong className="text-gray-700">Aman Al Nukhba</strong>, we
              provide a professional, AI-powered vehicle inspection experience
              built on the latest diagnostic technologies and the highest
              standards of accuracy and transparency.
            </p>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed text-center">
              All inspections are performed inside our advanced testing center
              in Sharjah, where we provide every client with a detailed
              explanation of each inspection point—ensuring full understanding
              of the vehicle's true condition before buying or selling.
            </p>
          </div>
        </div>
      </section>

      {/* Why Pre-Purchase Inspection Important Section */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
              Why is a <span className="text-gray-900">Pre-Purchase</span>{" "}
              Inspection Important?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/avoid.webp"
                    alt="Avoid Costly Repairs Later"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  Avoid Costly Repairs Later
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Our inspection uncovers hidden issues like engine problems,
                  structural damage, or wear and tear, saving you from expensive
                  repairs after purchase.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/negotiate.webp"
                    alt="Negotiate a Better Deal"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  Negotiate a Better Deal
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Save money by knowing the car's actual condition, giving you
                  leverage to negotiate the price or request necessary repairs
                  before buying.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/confidence.webp"
                    alt="Buy with Confidence"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  Buy with Confidence
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Our thorough inspection ensures the car is safe, reliable, and
                  worth the investment, giving you peace of mind before making a
                  decision.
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
              Get Your{" "}
              <span className="text-green-600">
                Comprehensive Car Inspection
              </span>{" "}
              in 3 simple Steps
            </h2>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
              {/* Step 1 */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/step1.webp"
                    alt="Booking"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Booking
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  Choose your inspection date and pay online. Our manager will
                  contact you shortly for coordination.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/step2.webp"
                    alt="Inspection"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Inspection
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  Your account manager will coordinate directly with the seller
                  to arrange and perform the inspection.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/step3.webp"
                    alt="Report"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Report
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  Our inspector will provide a detailed report to help you
                  decide whether to purchase the car or not.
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
                  className="w-4 h-4 sm:w-5 sm:h-5 mr-2"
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
                <span className="uppercase tracking-wide">BOOK NOW</span>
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
              Your Trusted Partner for Used Car{" "}
              <span className="text-green-600">Inspections and Mobile</span> PPI
              Services
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed text-left sm:text-center">
              Purchasing a used car in Dubai can be an excellent investment but
              comes with risks. Hidden mechanical issues, past accidents, or
              concealed defects can turn your dream car into a costly nightmare.
              At <strong>Aman Al Nukhba</strong>, we provide comprehensive
              Pre-Purchase Car Inspection (PPI) services to ensure you make an
              informed decision. Our AI Powered Inspection technology offers
              detailed, accurate reports, while our expert vehicle inspection
              services in Dubai provide on-the-spot assessments. We also offer
              the convenience of inspection at doorstep, allowing you to have
              your car thoroughly inspected wherever you are.
            </p>
          </div>
        </div>
      </section>

      {/* What is Pre-Purchase Inspection Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              What is a Pre-Purchase{" "}
              <span className="text-green-600">Car Inspection in Dubai?</span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              A <strong>Pre Purchase Car Inspection in Dubai</strong> is a
              thorough assessment of a used car's condition before finalizing
              the purchase. Our certified inspectors examine various aspects of
              the vehicle, including:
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
                  "Engine performance and transmission",
                  "Brakes and suspension",
                  "Exterior and interior condition",
                  "Tire health and alignment",
                  "Accident history and previous repairs",
                  "Electrical system diagnostics",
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
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                With our <strong>detailed PPI reports</strong>, you can
                confidently negotiate the right price and avoid unexpected
                repairs.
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
              Why Choose <span className="text-green-600">Aman?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[450px] rounded-lg overflow-hidden">
                <img
                  src="/imgi2.webp"
                  alt="Car inspection service"
                  className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[450px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            {/* List */}
            <div className="order-1 lg:order-2">
              <ul className="space-y-3 sm:space-y-4">
                {[
                  {
                    title: "Certified in-center inspection",
                    text: "No mobile inspection services",
                  },
                  {
                    title: "Full inspection of all systems",
                    text: "Body – Chassis – Engine – Gearbox – Electrical – Computer",
                  },
                  {
                    title: "AI-supported detailed reports",
                    text: "Comprehensive reports with advanced AI technology",
                  },
                  {
                    title: "Highly experienced and specialized technicians",
                    text: "Expert team with extensive knowledge",
                  },
                  {
                    title: "Clear, direct explanation of all findings",
                    text: "Full understanding of every inspection point",
                  },
                  {
                    title: "Fast processing time + full report with photos",
                    text: "Quick turnaround with detailed visual documentation",
                  },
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
              Our <span className="text-green-600">Main Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Pre-Purchase Inspection (PPI)",
                description:
                  "A complete inspection before buying any vehicle—ensuring it is free from major faults, hidden repairs, or accident damage.",
              },
              {
                title: "Pre-Sale Inspection",
                description:
                  "Prepare your car for sale with a trusted technical report that increases buyer confidence and improves sales opportunities.",
              },
              {
                title: "Chassis & Body Inspection",
                description:
                  "Instant and precise detection of bends, cuts, welding, or previous accident repairs using advanced measuring equipment.",
              },
              {
                title: "Engine & Gearbox Inspection",
                description:
                  "Detailed evaluation of engine performance, cylinder compression, abnormal noises, temperature, leaks, and transmission shift quality.",
              },
              {
                title: "Computer Diagnostic (OBD)",
                description:
                  "Scanning all current and hidden fault codes with technical interpretation of their impact on the vehicle.",
              },
              {
                title: "Electrical System Inspection",
                description:
                  "Full check of lights, sensors, wiring harnesses, battery, alternator, starter, and all electrical circuits.",
              },
              {
                title: "Suspension & Brake Inspection",
                description:
                  "Shock absorbers, bushings, arms, brake discs & pads, ABS, and more.",
              },
              {
                title: "Full Comprehensive Inspection",
                description:
                  "Our most complete package — the gold standard for accurate inspection before purchase or long-distance travel.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300"
              >
                <div className="flex flex-col">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                    <span className="mr-2 flex-shrink-0 mt-1">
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
              Mobile Car Inspection Service{" "}
              <span className="text-green-600">in Dubai</span> We Come to You
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              Busy schedule? No problem! Our{" "}
              <strong>mobile car inspection service</strong> brings the
              expertise to your doorstep. Whether you're at home, work, or a
              dealership, our inspectors will assess the car's condition
              on-site, saving you time and effort.
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
              {/* Convenient */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/convenience.webp"
                    alt="Convenient"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Convenient
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  No need to drive to a workshop; we come to your location.
                </p>
              </div>

              {/* Comprehensive Check */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/execution.webp"
                    alt="Comprehensive Check"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Comprehensive Check
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  Our team inspects all crucial components and provides a
                  detailed report.
                </p>
              </div>

              {/* Fast Service */}
              <div className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 sm:mb-6 flex items-center justify-center">
                  <img
                    src="/service-delivery.webp"
                    alt="Fast Service"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Fast Service
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm mx-auto">
                  Get real-time updates and immediate feedback on the car's
                  condition.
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
                  className="w-4 h-4 sm:w-5 sm:h-5 mr-2"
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
                <span className="uppercase tracking-wide">BOOK NOW</span>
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
              Book Car PPI{" "}
              <span className="text-green-600">Service in Dubai Online</span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              Booking your <strong>car inspection service in Dubai</strong> is
              simple and hassle-free. Follow these steps:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <img
                  src="/imgi1.webp"
                  alt="Car inspection service"
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            {/* List */}
            <div className="order-1 lg:order-2">
              <ul className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
                {[
                  "Visit our website and choose your preferred inspection package.",
                  "Enter the vehicle details and inspection location.",
                  "Select a convenient time slot for the inspection.",
                  "Our certified inspector conduct the assessment and provide a detailed report.",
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
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                With <strong>Aman Al Nukhba</strong>, you can book your PPI
                service online in just a few clicks!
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
              Benefits of Mobile{" "}
              <span className="text-gray-900">Car Inspections</span> in Dubai
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {/* Card 1 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/save-time.webp"
                    alt="Saves Time & Effort"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  Saves Time & Effort
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  There is no need to visit a workshop; we inspect the vehicle
                  at your location.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/auditor.webp"
                    alt="Expert Analysis"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  Expert Analysis
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Our professionals assess the vehicle's condition in detail.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/decision-making.webp"
                    alt="Better Decision Making"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  Better Decision Making
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Receive a full report before making a purchase.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/save-money.webp"
                    alt="Avoid Costly Repairs"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  Avoid Costly Repairs
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Detect potential mechanical issues before buying.
                </p>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 sm:col-span-2 md:col-span-1">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/Untitled-design1.webp"
                    alt="Inspection at Doorstep"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  Inspection at Doorstep
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Enjoy the convenience of a professional car inspection at your
                  doorstep. Save time and effort while ensuring a reliable,
                  hassle-free inspection experience.
                </p>
              </div>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 sm:col-span-2 md:col-span-1">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                  <img
                    src="/Untitled-design2.webp"
                    alt="AI Powered Inspection"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  AI Powered Inspection
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Leverage cutting-edge AI technology for accurate and efficient
                  mobile car inspections. Get detailed reports instantly,
                  ensuring your car's condition is thoroughly assessed.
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
              How Does a Pre-Purchase{" "}
              <span className="text-green-600">Car Inspection Work?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <div className="space-y-4 sm:space-y-5">
                {[
                  {
                    title: "Schedule an Appointment",
                    text: "Book online or call us to schedule an inspection.",
                  },
                  {
                    title: "On-Site Inspection",
                    text: "Our experts assess the vehicle at the specified location.",
                  },
                  {
                    title: "Detailed Report",
                    text: "We provide a full report, including images and diagnostics.",
                  },
                  {
                    title: "Expert Advice",
                    text: "Our team guides you on potential concerns and next steps.",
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
                  src="/imgi2.webp"
                  alt="Car inspection service"
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas We Serve Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              Areas We Serve <span className="text-green-600">in Dubai</span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              We offer <strong>vehicle inspection services across Dubai</strong>
              , including
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Image */}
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

            {/* List */}
            <div className="order-1 lg:order-2">
              <ul className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
                {[
                  "Dubai Marina",
                  "Downtown Dubai",
                  "Jumeirah",
                  "Business Bay",
                  "Al Barsha",
                  "Deira",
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
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                No matter where you are, <strong>Aman Al Nukhba</strong> ensures
                a seamless inspection experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Book Your Pre-Purchase Car Inspection Today Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
              Book Your Pre-Purchase{" "}
              <span className="text-green-600">Car Inspection</span> Today!
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed mb-8 sm:mb-10">
              Don't take risks when buying a used car in Dubai. Let{" "}
              <strong>Aman Al Nukhba</strong> provide a{" "}
              <strong>comprehensive vehicle inspection</strong> to ensure you
              make a wise investment.{" "}
              <strong>Book your inspection today!</strong>
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gray-900 text-white text-sm sm:text-base md:text-lg font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span className="uppercase tracking-wide">Book now</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
