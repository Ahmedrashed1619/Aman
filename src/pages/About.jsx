const About = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a team of developers specialized in building professional web
            applications using the latest technologies
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600">
              We strive to be the first choice in developing professional web
              applications, and provide advanced technical solutions that meet
              our clients' needs.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600">
              We are committed to providing innovative and reliable technical
              solutions that help our clients achieve their business goals and
              reach new horizons.
            </p>
          </div>
        </div>

        {/* Technologies */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Technologies We Use
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "React", color: "bg-blue-100 text-blue-800" },
              { name: "Vite", color: "bg-purple-100 text-purple-800" },
              { name: "Tailwind CSS", color: "bg-cyan-100 text-cyan-800" },
              { name: "JavaScript", color: "bg-yellow-100 text-yellow-800" },
            ].map((tech) => (
              <div
                key={tech.name}
                className={`${tech.color} px-4 py-3 rounded-lg text-center font-medium`}
              >
                {tech.name}
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-primary-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-800">أ</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Ahmed Mohammed
              </h3>
              <p className="text-gray-600">Frontend Developer</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-primary-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-800">س</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Sarah Ahmed
              </h3>
              <p className="text-gray-600">UI/UX Designer</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-primary-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-800">م</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Mohammed Ali
              </h3>
              <p className="text-gray-600">Full Stack Developer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
