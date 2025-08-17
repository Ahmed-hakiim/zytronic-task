function RoomSuitesSection() {
  const rooms = [
    {
      id: 1,
      name: "Deluxe Rooms",
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "$800",
      beds: 2,
      bathrooms: 2,
      size: "450 sq ft"
    },
    {
      id: 2,
      name: "Junior Rooms",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "$600",
      beds: 1,
      bathrooms: 1,
      size: "350 sq ft"
    },
    {
      id: 3,
      name: "Family Rooms",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2076&q=80",
      price: "$1000",
      beds: 3,
      bathrooms: 2,
      size: "600 sq ft"
    },
    {
      id: 4,
      name: "Single Rooms",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "$400",
      beds: 1,
      bathrooms: 1,
      size: "250 sq ft"
    }
  ]

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider  bg-white p-2 rounded-lg">ROOM TYPES</span>
          <h2 className="text-4xl font-bold text-black mt-2">The Best Luxury Rooms And<br/> Suites</h2>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((room) => (
            <div key={room.id} className="rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Room Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover rounded-lg hover:scale-110 transition-transform duration-300"
                />
                {/* Price Badge */}
                <div className="absolute shadow-lg top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-lg  text-sm">
                  {room.price} / Night
                </div>
              </div>

              {/* Room Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">{room.name}</h3>
                
                {/* Amenities */}
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{room.beds} Bed{room.beds > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{room.bathrooms} Bath{room.bathrooms > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{room.size}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Experience luxury and comfort in our beautifully designed {room.name.toLowerCase()}. 
                </p>

                {/* Read More Button */}
                <button className="text-left border-b-2 border-green-600 text-green-600 hover:text-green-700 hover:border-green-700 py-1 font-semibold transition-colors duration-300 flex items-center space-x-2">
                  <span>Read More </span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RoomSuitesSection 