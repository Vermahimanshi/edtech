const Services = () => {
  const services = [
  {
    icon: "💻",
    title: "Technology Training",
    description:
      "Master cutting-edge programming, AI, and emerging technologies with hands-on projects guided by industry veterans.",
    features: [
      "Full-Stack Development",
      "Machine Learning & AI",
      "Cloud Computing",
      "DevOps & Automation"
    ],
    color: "emerald", // emerald-500, emerald-100, etc.
    popular: true,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=60" // Laptop & code
  },
  {
    icon: "📊",
    title: "Business Analytics",
    description:
      "Transform raw data into actionable insights with modern analytics tools and strategic thinking frameworks.",
    features: [
      "Data Science",
      "Business Intelligence",
      "Market Analysis",
      "Strategic Planning"
    ],
    color: "green",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=1200&auto=format&fit=crop&q=60" // Data dashboard
  },
  {
    icon: "🎨",
    title: "Design & UX",
    description:
      "Create exceptional user experiences through design thinking methodologies and user-centered design principles.",
    features: ["UI/UX Design", "Product Design", "Design Systems", "User Research"],
    color: "teal",
    image:
      "https://img.freepik.com/free-photo/college-students-different-ethnicities-cramming_23-2149891341.jpg?semt=ais_hybrid&w=740&q=80" // UX wireframe sketch
  },
  {
    icon: "🚀",
    title: "Entrepreneurship",
    description:
      "Learn startup fundamentals and business development strategies from founders who've built successful companies.",
    features: ["Business Planning", "Fundraising", "Lean Methodology", "Growth Strategies"],
    color: "lime",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&auto=format&fit=crop&q=60" // Startup rocket
  },
  {
    icon: "🔧",
    title: "Engineering",
    description:
      "Advanced engineering practices and system design principles for building robust, scalable solutions.",
    features: [
      "Software Architecture",
      "Systems Design",
      "Project Leadership",
      "Quality Engineering"
    ],
    color: "forest", // Custom forest green
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSotrab6ux5nn_03KhKDuN4anJ88JUmIPSwKg&s" // Engineering gears
  },
  {
    icon: "📈",
    title: "Digital Marketing",
    description:
      "Modern marketing strategies that drive growth, from content creation to performance analytics.",
    features: [
      "Growth Marketing",
      "Brand Strategy",
      "Social Media",
      "Performance Analytics"
    ],
    color: "sage", // Custom sage green
    image:
      "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?w=1200&auto=format&fit=crop&q=60" // Marketing analytics
  }
];


  const getColorClasses = (color) => {
    const colorMap = {
      emerald: {
        bg: "bg-emerald-500",
        hover: "hover:bg-emerald-600",
        light: "bg-emerald-50",
        border: "border-emerald-200",
        text: "text-emerald-700"
      },
      green: {
        bg: "bg-green-500",
        hover: "hover:bg-green-600", 
        light: "bg-green-50",
        border: "border-green-200",
        text: "text-green-700"
      },
      teal: {
        bg: "bg-teal-500",
        hover: "hover:bg-teal-600",
        light: "bg-teal-50", 
        border: "border-teal-200",
        text: "text-teal-700"
      },
      lime: {
        bg: "bg-lime-500",
        hover: "hover:bg-lime-600",
        light: "bg-lime-50",
        border: "border-lime-200", 
        text: "text-lime-700"
      },
      forest: {
        bg: "bg-green-700",
        hover: "hover:bg-green-800",
        light: "bg-green-50",
        border: "border-green-300",
        text: "text-green-800"
      },
      sage: {
        bg: "bg-green-600",
        hover: "hover:bg-green-700", 
        light: "bg-green-50",
        border: "border-green-200",
        text: "text-green-700"
      }
    }
    return colorMap[color] || colorMap.green
  }

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            🎯 What We Offer
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Industry-Led Training Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Six core areas where industry expertise makes the biggest difference in student outcomes
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color)
            return (
              <div 
                key={index}
                className={`relative bg-white rounded-2xl p-8 shadow-lg border-2 ${colors.border} hover:shadow-xl transition-all duration-300 group ${service.popular ? 'ring-2 ring-emerald-200' : ''}`}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-6 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-6">
                  <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
                    <img 
                      src={service.image}
                      alt={`${service.title} training`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {service.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className={`w-2 h-2 ${colors.bg} rounded-full flex-shrink-0`}></div>
                      <span className="text-gray-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className={`w-full ${colors.bg} ${colors.hover} text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300`}>
                  View Details
                </button>
              </div>
            )
          })}
        </div>

        {/* Bottom Section */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Custom Training Solutions Available
          </h3>
          <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
            Need something specific for your institution? We create tailored programs 
            based on your curriculum needs and industry requirements.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-green-700 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              Request Custom Program
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Schedule Consultation
            </button>
          </div>
          
          <div className="mt-8 flex justify-center items-center space-x-8 text-sm text-green-200">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-300 rounded-full"></span>
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-300 rounded-full"></span>
              <span>Flexible Scheduling</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-300 rounded-full"></span>
              <span>Industry Certified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services