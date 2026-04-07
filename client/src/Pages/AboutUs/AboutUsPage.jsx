import { motion } from 'framer-motion'
import { useState } from 'react'
import useMeasure from 'react-use-measure'
import AboutUs from '../../components/AboutUs/AboutUs'
import OurProcess from '../../components/AboutUs/OurProcess'
import WhyChooseUs from '../../components/AboutUs/WhyChooseUs'
import FAQ from '../../components/AboutUs/faqs'

const random = (min, max) => Math.random() * (max - min) + min

const GlowOrb = ({ width, height }) => {
  const [x] = useState(() => random(0, width))
  const [y] = useState(() => random(0, height))
  const size = random(150, 350)
  const duration = random(12, 28)

  const colors = [
    'rgba(223, 0, 0, 0.35)',
    'rgba(0, 180, 30, 0.3)',
    'rgba(0, 0, 252, 0.3)',
    'rgba(103, 0, 140, 0.3)',
    'rgba(36, 200, 255, 0.3)',
    'rgba(255, 255, 255, 0.2)'
  ]
  const color = colors[Math.floor(Math.random() * colors.length)]

  if (!width || !height) return null

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none mix-blend-screen"
      style={{
        width: size,
        height: size,
        top: y,
        left: x,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: 'blur(50px)',
        boxShadow: `0 0 120px ${color}`,
      }}
      animate={{
        x: [0, random(-60, 60)],
        y: [0, random(-60, 60)],
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
      }}
    />
  )
}

const HomePage = () => {
  const [ref, bounds] = useMeasure()
  const orbCount = 30 // Reduced for performance and clarity

  return (
    <div
      ref={ref}
      className="relative overflow-hidden min-h-screen bg-gradient-to-b from-gray-950 via-blue-950 to-gray-900 text-white"
    >
      
      {/* Glowing Orbs */}
      <div className="absolute inset-0 z-0">
        {Array.from({ length: orbCount }).map((_, i) => (
          <GlowOrb key={i} width={bounds.width} height={bounds.height} />
        ))}
        {/* Optional: soft gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80 pointer-events-none"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <AboutUs />
        <OurProcess />
        <WhyChooseUs />
        <FAQ />
      </div>
    </div>
  )
}

export default HomePage
