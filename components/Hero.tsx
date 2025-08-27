'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Download, Mail, Github, Linkedin, Calendar, MapPin, Briefcase, Code, Database, Globe } from 'lucide-react'
import ProfilePicture from './ProfilePicture'
import { useState, useEffect } from 'react'

const Hero = () => {
  const [textIndex, setTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 300], [0, 100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  const typewriterTexts = [
    "Hi, I'm Alamin Hossain",
    "Full-Stack Developer",
    "Laravel & Node.js Expert",
    "React, Next.js & Angular"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % typewriterTexts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let currentText = typewriterTexts[textIndex]
    let currentIndex = 0
    setDisplayText('')

    const typeInterval = setInterval(() => {
      if (currentIndex < currentText.length) {
        setDisplayText(currentText.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(typeInterval)
      }
    }, 100)

    return () => clearInterval(typeInterval)
  }, [textIndex])

  const scrollToContact = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const stats = [
    { icon: <Briefcase className="w-5 h-5" />, value: '8+', label: 'Years Experience' },
    { icon: <Code className="w-5 h-5" />, value: '25+', label: 'Technologies' },
    { icon: <Database className="w-5 h-5" />, value: '150+', label: 'Projects Delivered' },
    { icon: <Globe className="w-5 h-5" />, value: '8+', label: 'Companies' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  const floatingTexts = [
    { text: "Laravel", x: 20, y: 20, delay: 0 },
    { text: "Node.js", x: -30, y: 40, delay: 1 },
    { text: "NestJS", x: 50, y: -20, delay: 2 },
    { text: "React", x: -40, y: -40, delay: 3 }
  ]

  return (
    <section id="home" className="section-padding pt-32 pb-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 overflow-hidden relative">
      {/* Floating Text Particles */}
      {floatingTexts.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-blue-200 text-sm font-mono pointer-events-none select-none"
          style={{
            left: `${50 + item.x}%`,
            top: `${30 + item.y}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.5, 0],
            scale: [0, 1, 0],
            y: [0, -20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {item.text}
        </motion.div>
      ))}

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium hover:bg-blue-200 transition-all duration-300 cursor-pointer group"
                whileHover={{ scale: 1.05, rotate: 2 }}
                animate="float"
                variants={floatingVariants}
              >
                <Briefcase className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                Available for opportunities
              </motion.div>
              
              <motion.h1 
                className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight"
                variants={itemVariants}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  {displayText}
                </span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-1 h-16 bg-blue-600 ml-2"
                />
              </motion.h1>
              
              <motion.h2 
                className="text-2xl md:text-3xl font-semibold text-gray-700"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  color: "#1e40af"
                }}
                transition={{ duration: 0.3 }}
              >
                Senior Full-Stack Developer
              </motion.h2>
              
              <motion.p 
                className="text-lg text-gray-600 leading-relaxed max-w-lg"
                variants={itemVariants}
                whileHover={{ 
                  color: "#374151",
                  x: 5
                }}
                transition={{ duration: 0.3 }}
              >
                I craft exceptional digital experiences with{' '}
                <motion.span 
                  className="font-semibold text-blue-600"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  8+ years
                </motion.span>{' '}
                of expertise in{' '}
                <motion.span 
                  className="font-semibold text-indigo-600"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  Laravel, Node.js, React, Next.js, and Angular
                </motion.span>. 
                Specializing in building scalable, high-performance full-stack web applications that drive business growth.
              </motion.p>
              
              <motion.div 
                className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <p className="text-sm text-gray-700 font-medium">
                    <span className="text-blue-600 font-semibold">150+ Projects</span> delivered • 
                    <span className="text-indigo-600 font-semibold"> 8+ Companies</span> served • 
                    <span className="text-green-600 font-semibold"> 25+ Technologies</span> mastered
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Enhanced Stats with Hover Animations */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
              variants={itemVariants}
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center group cursor-pointer"
                  whileHover={{ 
                    scale: 1.1,
                    y: -5
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div 
                    className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-3 mx-auto group-hover:bg-blue-200 transition-all duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="text-blue-600 group-hover:text-blue-700 transition-colors duration-300">
                      {stat.icon}
                    </div>
                  </motion.div>
                  <motion.div 
                    className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.button 
                onClick={scrollToContact} 
                className="btn-primary text-lg px-8 py-4 relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                Let's Discuss Your Project
              </motion.button>
              <motion.button 
                className="btn-secondary text-lg px-8 py-4 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5 mr-2 inline group-hover:animate-bounce transition-all duration-300" />
                Download Resume
              </motion.button>
            </motion.div>

            <motion.div 
              className="flex space-x-4"
              variants={itemVariants}
            >
              {[
                { icon: Mail, href: "mailto:alamin20192019@gmail.com", label: "Email" },
                { icon: Github, href: "https://github.com/alamin209", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/alamin-hossain-751a74b2/", label: "LinkedIn" }
              ].map((social, index) => (
                <motion.a 
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-100 hover:bg-blue-100 rounded-full transition-all duration-300 group"
                  aria-label={social.label}
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 360,
                    y: -5
                  }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <social.icon className="w-5 h-5 text-gray-700 group-hover:text-blue-600 transition-colors duration-300" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 100 }}
            className="flex justify-center lg:justify-end"
            style={{ y, opacity }}
          >
            <ProfilePicture />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
