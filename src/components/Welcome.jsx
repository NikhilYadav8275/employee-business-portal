import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform } from 'framer-motion'
import WelcomeMenu from './WelcomeMenu'
import Footer from './Footer'

function Welcome() {
  const { scrollYProgress } = useScroll()

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.6])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05])

  return (
    <div className="relative min-h-screen w-full overflow-y-auto">
      {/* Animated Background Image */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity, scale }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <img
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80"
          alt="Business Office"
          className="w-full h-[200vh] object-cover"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-black/25"
        style={{ opacity }}
        transition={{ duration: 0.6 }}
      ></motion.div>

      <div className="fixed top-0 left-0 w-full z-30">
        <WelcomeMenu />
      </div>
      
      <main className="relative z-10 h-[200vh]"></main>

      <div className="fixed bottom-0 left-0 w-full z-30">
        <Footer />
      </div>
    </div>
  )
}

export default Welcome
