const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            📖 Our Story
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why TeachToTech Exists
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We saw a disconnect between what students learn and what employers need. 
            So we built a bridge connecting industry expertise directly to classrooms.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          
          {/* Problem Statement */}
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
              <span className="text-2xl">❌</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">The Problem</h3>
            <p className="text-gray-600 mb-4">
              Students graduate with theoretical knowledge but lack practical skills employers demand.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>• Outdated curriculum</li>
              <li>• Academic-industry gap</li>
              <li>• Limited real-world exposure</li>
            </ul>
          </div>

          {/* Solution */}
          <div className="bg-green-600 text-white rounded-xl p-8 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-bold mb-4">Our Solution</h3>
            <p className="text-green-100 mb-4">
              We connect students with industry veterans who bring real-world experience into the classroom.
            </p>
            <ul className="text-sm text-green-200 space-y-2">
              <li>• Expert-led sessions</li>
              <li>• Current industry practices</li>
              <li>• Hands-on project work</li>
            </ul>
          </div>

          {/* Results */}
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">The Impact</h3>
            <p className="text-gray-600 mb-4">
              Students become job-ready with skills that matter in today's competitive market.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>• Higher employment rates</li>
              <li>• Industry-ready graduates</li>
              <li>• Better starting salaries</li>
            </ul>
          </div>
        </div>

        {/* Two Column Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left: Image and Quote */}
          <div className="space-y-6">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Industry professional teaching students"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
            </div>
            
            {/* Quote */}
            <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-green-600">
              <blockquote className="text-lg text-gray-700 italic mb-4">
                "The best way to learn is from someone who's actually done the work. 
                Our experts don't just teach concepts—they share real experiences."
              </blockquote>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">R</span>
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">Rahul Kumar Dixit</div>
                  <div className="text-sm text-gray-600">Founder, TeachToTech</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Mission and Values */}
          <div className="space-y-8">
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                To make education more relevant by connecting students with industry professionals 
                who can share real-world knowledge, practical skills, and current market insights.
              </p>
            </div>

            {/* Key Features */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-gray-900">What Makes Us Different</h4>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900">Vetted Industry Experts</h5>
                    <p className="text-gray-600">All our trainers have 10+ years of hands-on industry experience</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900">Current Content</h5>
                    <p className="text-gray-600">Training materials updated based on latest industry trends</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900">Flexible Integration</h5>
                    <p className="text-gray-600">Seamlessly fits into existing college curriculum and schedules</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-green-50 rounded-xl p-6 border border-green-100">
              <h4 className="font-bold text-gray-900 mb-2">Ready to Transform Your Curriculum?</h4>
              <p className="text-gray-600 mb-4 text-sm">
                Join 1000+ institutions already benefiting from industry expertise
              </p>
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Get Started Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About