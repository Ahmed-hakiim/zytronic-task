function AboutSection() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="relative">
            <div className="relative w-80 h-96 mx-auto">
              <div className="w-full h-full overflow-hidden rounded-lg">
                <img 
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Luxury Hotel Lobby" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Experience Badge */}
              <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/2 bg-white text-green-600 rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-lg">
                <div className="text-xs font-bold">50 YEARS OF</div>
                <div className="text-xs">EXPERIENCE</div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div>
            <div className="mb-6">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider bg-white p-2 rounded-lg">ABOUT FIXYLAND</span>
              <h2 className="text-4xl font-bold text-gray-800 mt-2">World Class Luxury Hotel and Resort Near City</h2>
            </div>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Experience the epitome of luxury and comfort at our world-class hotel. 
              Nestled in the heart of the city, we offer unparalleled service, 
              stunning accommodations, and amenities that exceed expectations.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-green-600 font-semibold">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-green-600">24 Hours Emergency Service</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-green-600">Comfortable and Luxurious</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-green-600">Free Wi-Fi Access</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-green-600">Premium Room Service</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-green-600">Spa & Wellness Center</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-green-600">Fine Dining Restaurant</span>
              </div>
            </div>

            {/* CEO Signature */}
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80" 
                  alt="Robert L. Robinson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-semibold text-gray-800">Robert L. Robinson</div>
                <div className="text-sm text-gray-600">CEO & FOUNDER</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Intercepted Sections Design */}
      <div className="relative mt-20 overflow-hidden">
        <div className="relative h-32">
          {/* Top Banner - Angled Upwards */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-teal-500 transform -skew-y-3 origin-right z-10">
            <div className="flex items-center justify-center h-full text-white font-bold text-lg tracking-wider">
              <span className="mx-4">Luxury Hotel</span>
              <span className="text-2xl">★</span>
              <span className="mx-4">Hotel & Resort</span>
              <span className="text-2xl">★</span>
              <span className="mx-4">Holiday Booking</span>
              <span className="text-2xl">★</span>
              <span className="mx-4">Hotel Relaxation</span>
            </div>
          </div>
          
          {/* Bottom Banner - Angled Downwards */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gray-800 transform skew-y-2 origin-right ">
            <div className="flex items-center justify-center h-full text-white font-bold text-lg tracking-wider">
            <span className="mx-4">Luxury Hotel</span>
              <span className="text-2xl">★</span>
              <span className="mx-4">Hotel & Resort</span>
              <span className="text-2xl">★</span>
              <span className="mx-4">Holiday Booking</span>
              <span className="text-2xl">★</span>
              <span className="mx-4">Hotel Relaxation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection 