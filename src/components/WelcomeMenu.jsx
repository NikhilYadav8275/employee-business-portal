import React from 'react'
import { Link } from 'react-router-dom'

function WelcomeMenu() {
  return (
    <nav className="bg-white/20 backdrop-blur-md shadow-md w-full py-3 px-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-white">DreamTech</h1>
      <div className="flex space-x-4">
        <button className="px-4 py-2 text-white font-medium rounded-xl hover:bg-white/30 transition duration-300">
          <Link to= {'/login'}>Login</Link>
        </button>
        <button className="px-4 py-2 bg-blue-600/80 text-white font-medium rounded-xl hover:bg-blue-700/80 transition duration-300">
          <Link to = {'/register'}>Register</Link>
        </button>
      </div>
    </nav>
  )
}

export default WelcomeMenu
