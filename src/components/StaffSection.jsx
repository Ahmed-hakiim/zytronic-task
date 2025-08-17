function StaffSection() {
  const staff = [
    {
      id: 1,
      name: "Michael Dean",
      title: "Chef Master",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    },
    {
      id: 2,
      name: "Arnold Taylor",
      title: "Room Cleaner",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    },
    {
      id: 3,
      name: "Michael Dean",
      title: "Assistant Chef",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    },
    {
      id: 4,
      name: "Michael Dean",
      title: "Supervisor",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    }
  ]

  return (
    <div>
      {/* Staff Section with Green Background */}
      <section className="py-20 bg-green-800 dark:bg-green-900 relative">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-gray-300 dark:text-gray-200 font-semibold text-sm uppercase tracking-wider bg-white dark:bg-gray-800 shadow-lg rounded-lg text-black dark:text-white p-2 font-semibold">PIXYLAND STAFF</span>
            <h2 className="text-4xl font-bold text-white mt-2">Expert Staff Persons</h2>
          </div>

          {/* Staff Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {staff.map((member) => (
              <div key={member.id} className="text-center group">
                <div className="relative">
                  {/* Main Card Container */}
                  <div className="w-56 h-80 mx-auto rounded-lg overflow-hidden bg-white dark:bg-gray-800 shadow-lg dark:shadow-gray-900/50 group-hover:shadow-xl dark:group-hover:shadow-gray-900/70 transition-shadow duration-300 lg:-mb-44">
                    {/* Picture Section */}
                    <div className="relative h-56">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover"
                      />
                      {/* Plus Icon - Square background inside picture */}
                      <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-700 dark:bg-green-600 rounded flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    
                    {/* Name and Title Section */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{member.name}</h3>
                      {/* Dashed line separator and title side by side */}
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-8 h-px bg-green-400 dark:bg-green-300 border-dashed border-green-400 dark:border-green-300"></div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">{member.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* White space section to accommodate overlapping cards */}
      <section className="py-20 bg-white dark:bg-gray-900 -mt-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* This space is now occupied by the overlapping cards */}
        </div>
      </section>

      {/* Travel Icons Section with White Background */}
      <section className="py-12 bg-white dark:bg-gray-900 mt-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center space-x-12">
            {/* Travel Icons */}
            <div className="w-12 h-12 text-gray-400 dark:text-gray-500">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 21c-1.39 0-2.78-.47-4-1.32-2.44 1.71-5.56 1.71-8 0C6.78 20.53 5.39 21 4 21H2v2h2c1.38 0 2.74-.35 4-.99 2.52 1.29 5.48 1.29 8 0 1.26.65 2.62.99 4 .99h2v-2h-2zM3.95 19H4c1.6 0 3.02-.88 4-2 .98 1.12 2.4 2 4 2s3.02-.88 4-2c.98 1.12 2.4 2 4 2h.05l1.89-6.68c.08-.26.06-.54-.06-.78s-.34-.42-.6-.5L20 10.62V6c0-1.1-.9-2-2-2h-3V1H9v2H6c-1.1 0-2 .9-2 2v4.62l-1.29.42c-.26.08-.48.26-.6.5s-.15.52-.06.78L3.95 19zM6 6h12v3.97L12 8 6 9.97V6z"/>
              </svg>
            </div>
            <div className="w-12 h-12 text-gray-400 dark:text-gray-500">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <div className="w-12 h-12 text-gray-400 dark:text-gray-500">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <div className="w-12 h-12 text-gray-400 dark:text-gray-500">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
              </svg>
            </div>
            <div className="w-12 h-12 text-gray-400 dark:text-gray-500">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 7c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5 2.24-5 5-5zm0 2c-1.65 0-3 1.35-3 3s1.35 3 3 3 3-1.35 3-3-1.35-3-3-3zm0-4c-4.42 0-8 3.58-8 8h2c0-3.31 2.69-6 6-6s6 2.69 6 6h2c0-4.42-3.58-8-8-8z"/>
              </svg>
            </div>
            <div className="w-12 h-12 text-gray-400 dark:text-gray-500">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default StaffSection 