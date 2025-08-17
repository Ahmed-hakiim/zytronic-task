function SpecialOffersSection() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider bg-white p-2 rounded-lg shadow-lg">SPECIAL OFFERS</span>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">Special Discount for Hotel & <br/> Resort Booking</h2>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hotel Booking Offer */}
          <div className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-80">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Hotel Booking" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <button className="rounded-lg border-b-2 border-l-2 border-white px-4 py-2 shadow-lg">30% OFF</button>
                <h3 className="text-2xl font-bold mb-2">Get 30% Off on Hotel Booking</h3>
                <p className="text-gray-200 mb-4">Experience luxury at an unbeatable price</p>
                <button className="bg-white hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2">
                  <span>Book Now </span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Resort Booking Offer */}
          <div className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-80">
              <img 
                src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80" 
                alt="Resort Booking" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
              <button className="rounded-lg border-b-2 border-l-2 border-white px-4 py-2 shadow-lg">30% OFF</button>
                <h3 className="text-2xl font-bold mb-2">Get 35% Off on Resort Booking</h3>
                <p className="text-gray-200 mb-4">Escape to paradise with exclusive savings</p>
                <button className="bg-white hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2">
                  <span>Book Now </span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SpecialOffersSection 