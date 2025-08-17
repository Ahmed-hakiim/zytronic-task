import { useState, useEffect } from 'react'
import Navbar from '../Navbar.jsx'

function HeroSection() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setIsScrolled(scrollPosition > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Sticky Navbar */}
      <Navbar isScrolled={isScrolled} />

      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/100 to-black/100 dark:from-gray-900/100 dark:to-gray-900/100">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center bg-no-repeat opacity-50 dark:opacity-40"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Book With Best <br /> <span className="text-yellow-300 dark:text-yellow-400">Luxury Hotel </span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 dark:text-gray-300 max-w-2xl mx-auto">
          Experience unparalleled luxury and comfort in our world-class hotel. 
          Discover the perfect blend of elegance and modern amenities.
        </p>
        
        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-gray-800 dark:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 transform hover:scale-105 flex items-center space-x-2">
            <span>Explore More</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
          </button>
          <button className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-gray-800 dark:hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
            <span>Our Services </span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
          </button>
        </div>
      </div>
    </section>
    
  )
}

export default HeroSection 