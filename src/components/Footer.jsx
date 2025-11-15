import React from 'react'

function Footer() {
  return (
    <div>
      <footer className="bg-white/30 backdrop-blur-md shadow-inner w-full py-4 mt-10">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <p className="text-gray-700 text-sm font-medium">
          © {new Date().getFullYear()} DreamTech. All rights reserved.
        </p>
        <div className="flex space-x-6">
          <a
            href="/about"
            className="text-gray-700 hover:text-blue-600 transition duration-300"
          >
            About
          </a>
          <a
            href="/contact"
            className="text-gray-700 hover:text-blue-600 transition duration-300"
          >
            Contact
          </a>
          <a
            href="/privacy"
            className="text-gray-700 hover:text-blue-600 transition duration-300"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer
