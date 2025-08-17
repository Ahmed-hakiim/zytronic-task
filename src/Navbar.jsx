import { useState } from 'react'
import ThemeToggle from './components/ThemeToggle.jsx'

function Navbar({ isScrolled = false }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white dark:bg-gray-800 shadow-lg' : ''}`}>
      {/* First Section - Green Background */}
      <div className="bg-green-700 dark:bg-green-800 text-white px-4 sm:px-6 py-2 sm:py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left side - 3 lists - Hidden on mobile */}
          <div className="hidden md:flex space-x-4 lg:space-x-8">
            <ul className="flex space-x-2 lg:space-x-4">
              <li className="text-xs lg:text-sm">123 Luxury Street, New York, NY 10001</li>
            </ul>
            <ul className="flex space-x-2 lg:space-x-4">
              <li className="text-xs lg:text-sm">info@domain.com</li>
            </ul>
            <ul className="flex space-x-2 lg:space-x-4">
              <li className="text-xs lg:text-sm">+1 (555) 123-4567</li>
            </ul>
          </div>
          
          {/* Mobile contact info */}
          <div className="md:hidden text-xs">
            <span>+1 (555) 123-4567</span>
          </div>
          
          {/* Right side - Social media icons */}
          <div className="flex space-x-2 sm:space-x-4">
            <a href="#" className="hover:text-green-200 transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-green-200 transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-green-200 transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-green-200 transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 7h-7V6c0-.552.448-1 1-1h5c.552 0 1 .448 1 1v1zm-7 10v-1c0-.552.448-1 1-1h5c.552 0 1 .448 1 1v1h-7zm0-5v-1c0-.552.448-1 1-1h5c.552 0 1 .448 1 1v1h-7zM9 7H2V6c0-.552.448-1 1-1h5c.552 0 1 .448 1 1v1zm0 10v-1c0-.552.448-1 1-1h5c.552 0 1 .448 1 1v1H9zm0-5v-1c0-.552.448-1 1-1h5c.552 0 1 .448 1 1v1H9z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Second Section - No Background initially, white background when scrolled */}
      <div className={`px-4 sm:px-6 py-3 sm:py-4 transition-all duration-300 ${isScrolled ? 'bg-white dark:bg-gray-800' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left side - Logo */}
          <div className="flex items-center">
            <div className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${isScrolled ? 'text-gray-800 dark:text-white' : 'text-white'}`}>
              FixyLand
            </div>
          </div>
          
          {/* Center - Navigation items - Hidden on mobile */}
          <nav className="hidden lg:flex space-x-8 font-semibold">
            <div className="flex items-center space-x-1 cursor-pointer group ">
              <span className={`transition-colors ${isScrolled ? 'text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400' : 'text-white hover:text-yellow-300'}`}>Home</span>
              <svg className={`w-4 h-4 transition-colors ${isScrolled ? 'text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400' : 'text-white group-hover:text-yellow-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex items-center space-x-1 cursor-pointer group">
              <span className={`transition-colors ${isScrolled ? 'text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400' : 'text-white hover:text-yellow-300'}`}>Pages</span>
              <svg className={`w-4 h-4 transition-colors ${isScrolled ? 'text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400' : 'text-white group-hover:text-yellow-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex items-center space-x-1 cursor-pointer group">
              <span className={`transition-colors ${isScrolled ? 'text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400' : 'text-white hover:text-yellow-300'}`}>Rooms</span>
              <svg className={`w-4 h-4 transition-colors ${isScrolled ? 'text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400' : 'text-white group-hover:text-yellow-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex items-center space-x-1 cursor-pointer group">
              <span className={`transition-colors ${isScrolled ? 'text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400' : 'text-white hover:text-yellow-300'}`}>Blog</span>
              <svg className={`w-4 h-4 transition-colors ${isScrolled ? 'text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400' : 'text-white group-hover:text-yellow-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex items-center space-x-1 cursor-pointer group">
              <span className={`transition-colors ${isScrolled ? 'text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400' : 'text-white hover:text-yellow-300'}`}>Contact</span>
              <svg className={`w-4 h-4 transition-colors ${isScrolled ? 'text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400' : 'text-white group-hover:text-yellow-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </nav>
          
          {/* Right side - Search, Filter, and Book button */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search and Filter - Hidden on mobile */}
            <button className={`hidden sm:block p-2 transition-colors ${isScrolled ? 'text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400' : 'text-white hover:text-yellow-300'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className={`hidden sm:block p-2 transition-colors ${isScrolled ? 'text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400' : 'text-white hover:text-yellow-300'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
            
            {/* Theme Toggle */}
            <ThemeToggle className={`${isScrolled ? 'text-gray-600 dark:text-gray-300' : 'text-white'}`} />
            
            {/* Book button - Responsive */}
            <button className="bg-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-gray-800 dark:text-gray-900 px-3 sm:px-6 py-2 rounded font-medium transition-colors flex items-center space-x-1 sm:space-x-2 text-sm sm:text-base">
              <span className="hidden sm:inline">Book your stay</span>
              <span className="sm:hidden">Book</span>
              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </button>
            
            {/* Mobile menu button */}
            <button 
              className="lg:hidden p-2 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className={`w-6 h-6 transition-colors ${isScrolled ? 'text-gray-600 dark:text-gray-300' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-800 shadow-lg border-t border-gray-200 dark:border-gray-700">
            <nav className="px-4 py-4 space-y-4">
              <div className="flex items-center space-x-1 cursor-pointer group">
                <span className="text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-colors">Home</span>
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="flex items-center space-x-1 cursor-pointer group">
                <span className="text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-colors">Pages</span>
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="flex items-center space-x-1 cursor-pointer group">
                <span className="text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-colors">Rooms</span>
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="flex items-center space-x-1 cursor-pointer group">
                <span className="text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-colors">Blog</span>
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="flex items-center space-x-1 cursor-pointer group">
                <span className="text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-colors">Contact</span>
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </nav>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar 