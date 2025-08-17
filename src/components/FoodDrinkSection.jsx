function FoodDrinkSection() {
  return (
    <section className="py-20 bg-white">
      <div className="w-full ">
        {/* Video Section */}
        <div className="relative mb-16">
          <div className="relative h-96 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="Restaurant Dining" 
              className="w-full h-full object-cover"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <button className="bg-white/90 hover:bg-white text-gray-800 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:px-16">
          {/* Left Side - Content */}
          <div>
            <div className="mb-6">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider bg-white p-2 rounded-lg shadow-lg">FOOD & DRINK</span>
              <h2 className="text-4xl font-bold text-gray-800 mt-2">Quality Food And Drink <br/> Your Trip Are Enjoyable</h2>
            </div>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Indulge in culinary excellence with our world-class restaurants and bars. 
              Our expert chefs create unforgettable dining experiences using the finest 
              ingredients and innovative techniques.
            </p>

            {/* Features List */}
            <div className="space-y-6 mb-8">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-black font-bold">Free Breakfast, Tea & Coffee</span>
                </div>
                <p className="text-gray-600 text-sm ml-9 w-3/4">Start your day with a complimentary continental breakfast featuring fresh pastries, seasonal fruits, and premium coffee selections.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-black font-bold">Restaurant & Bar</span>
                </div>
                <p className="text-gray-600 text-sm ml-9 w-3/4">Experience fine dining at our award-winning restaurant and unwind with craft cocktails at our elegant bar.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 border-2 border-green-600 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-black font-bold">Room Service Available</span>
                </div>
                <p className="text-gray-600 text-sm ml-9 w-3/4">Enjoy delicious meals in the comfort of your room with our 24/7 room service featuring our full restaurant menu.</p>
              </div>
            </div>

            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2">
              <span>Learn More Hotel </span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </button>
          </div>

          {/* Right Side - Food Images */}
          <div className="relative">
            {/* Background Image (Left) */}
            <div className="relative rounded-lg overflow-hidden mb-4">
              <img 
                src="https://images.unsplash.com/photo-1504674900240-9a9049b7a57a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Food 1" 
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            
            {/* Foreground Image (Right) - Overlapping */}
            <div className="absolute top-8 right-0 w-3/4 rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80" 
                alt="Food 2" 
                className="w-full h-48 object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Popular Client Overlay */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-3 shadow-lg">
              <div className="text-center">
                <p className="text-gray-800 font-semibold text-sm mb-2">Popular Client</p>
                <div className="flex space-x-2 justify-center">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FoodDrinkSection 