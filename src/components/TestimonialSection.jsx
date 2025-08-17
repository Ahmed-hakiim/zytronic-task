function TestimonialSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Hotel Images */}
          <div className="relative">
            {/* Main Hotel Lobby Image */}
            <div className="rounded-lg overflow-hidden w-4/5">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Hotel Lobby Interior" 
                className="w-full h-96 object-cover"
              />
            </div>
            
            {/* Overlapping Outdoor Image */}
            <div className="absolute bottom-4 right-16 w-48 h-32 rounded-lg overflow-hidden shadow-lg border-2 border-white">
              <img 
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2076&q=80" 
                alt="Outdoor Pool Gathering" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Side - Testimonial */}
          <div>
            <div className="mb-6">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider bg-white rounded-lg shadow-lg p-2">TESTIMONIAL</span>
              <h2 className="text-4xl font-bold text-gray-800 mt-2">Amazing Feedback Say <br /> About Services</h2>
            </div>
            
            {/* Testimonial Card */}
            <div className="bg-green-50 rounded-lg p-8 shadow-sm">
              {/* Star Rating */}
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Customer Quote */}
              <blockquote className="text-gray-700 text-lg mb-6 leading-relaxed">
                "Special treat to dine, it was wow experience food was really delicious! outstanding dinner made by Mater chef. food experience was unfogetable!"
              </blockquote>

              {/* Customer Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-red-500">
                  <img 
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80" 
                    alt="Bella Andrew" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative">
                  <div className="font-semibold text-gray-800">Bella Andrew</div>
                  <div className="text-sm text-gray-600">Customer</div>
                  {/* Quote icon */}
                  <svg className="absolute -top-2 -left-2 w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialSection 