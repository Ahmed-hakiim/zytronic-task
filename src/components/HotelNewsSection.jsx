function HotelNewsSection() {
  const news = [
    {
      id: 1,
      title: "Most Expensive Hotel Rooms In New York",
      badge:"Hotel",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "January 10, 2024",
      author: "Admin",
      excerpt: "Discover the most luxurious and expensive hotel rooms that New York has to offer, featuring stunning views and world-class amenities."
    },
    {
      id: 2,
      title: "Our New Miami Beach Hotel is Open",
      badge:"Room",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2076&q=80",
      date: "January 8, 2024",
      author: "Admin",
      excerpt: "Experience the perfect blend of luxury and beachfront living at our newest property in the heart of Miami Beach."
    },
    {
      id: 3,
      title: "Top 10 Luxury Hotels Around The World",
      badge:"Resort",
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      date: "January 5, 2024",
      author: "Admin",
      excerpt: "Explore the world's most prestigious hotels that offer unparalleled luxury, exceptional service, and unforgettable experiences."
    }
  ]

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider bg-white shadow-lg rounded-lg  p-2">HOTEL NEWS</span>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">Get More Update For <br /> Fixyland</h2>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((article) => (
            <div key={article.id} className="rounded-lg overflow-hidden hover:shadow-xl hover:bg-white transition-all duration-300 max-w-sm mx-auto">
              {/* Article Image */}
              <div className="relative h-48 overflow-hidden rounded-b-lg hover:rounded-b-none transition-all duration-300">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                {/* Room Button */}
                <button className="absolute top-4 left-4 bg-green-700 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-green-700 transition-colors duration-300">
                  {article.badge}
                </button>
              </div>

              {/* Article Content */}
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-3">
                  {article.date} | {article.author}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <button className="bg-green-700 text-white hover:bg-green-700 py-2 px-4 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2 ">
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

export default HotelNewsSection 