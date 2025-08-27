'use client'

import { motion } from 'framer-motion'
import { Code, Database, Globe, Zap, Award, Users, Clock, Target } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: <Code className="w-8 h-8 text-blue-600" />,
      title: 'Full-Stack Development',
      description: 'Expert in both frontend and backend development with Laravel, Node.js, React, Angular, and modern web technologies.'
    },
    {
      icon: <Database className="w-8 h-8 text-blue-600" />,
      title: 'Database Expertise',
      description: 'Proficient in MongoDB, PostgreSQL, MySQL, and Redis for scalable data solutions.'
    },
    {
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      title: 'Modern Web Apps',
      description: 'Building responsive, SEO-optimized applications with Next.js, Angular, SSR, and modern state management.'
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: 'Performance Focused',
      description: 'Optimizing applications for speed, scalability, and exceptional user experience.'
    }
  ]

  const achievements = [
    { icon: <Award className="w-6 h-6" />, value: '8+', label: 'Years Experience' },
    { icon: <Users className="w-6 h-6" />, value: '150+', label: 'Projects Delivered' },
    { icon: <Clock className="w-6 h-6" />, value: '75+', label: 'Happy Clients' },
    { icon: <Target className="w-6 h-6" />, value: '25+', label: 'Technologies' }
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6"
          >
            <Award className="w-5 h-5 mr-2" />
            Professional Profile
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            I'm a passionate full-stack developer with over 8 years of experience creating innovative web solutions 
            that drive business growth and user engagement.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Professional Journey
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  With over 8 years of experience in web development, I specialize in React (Next.js), Angular, 
                  Node.js (ExpressJS, NestJS), Laravel, and modern databases. I've successfully developed and delivered more than 
                  150 websites, including e-commerce platforms, ERP systems, and microservices.
                </p>
                <p>
                  My expertise spans from building responsive UIs with React, Angular, and Tailwind CSS to architecting 
                  scalable backend systems with Laravel, Node.js, and NestJS. I'm passionate about creating applications that are not 
                  only functional but also provide exceptional user experiences.
                </p>
                <p>
                  I've led development teams, mentored junior developers, and consistently delivered projects 
                  on time while exceeding client expectations. My approach combines technical excellence with 
                  strategic thinking to solve complex business challenges.
                </p>
              </div>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100"
                >
                  <div className="flex justify-center mb-3">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <div className="text-blue-600">
                        {achievement.icon}
                      </div>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-1">{achievement.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{achievement.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900">
              Core Competencies
            </h3>
            <div className="grid gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all duration-300 border border-gray-200"
                >
                  <div className="flex-shrink-0 mt-1">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 text-lg">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-black opacity-10"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full translate-y-12 -translate-x-12"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6">
                Ready to Build Something Amazing?
              </h3>
              <p className="text-blue-100 mb-8 max-w-3xl mx-auto text-lg leading-relaxed">
                I'm always excited to take on new challenges and collaborate on innovative projects. 
                Let's discuss how we can work together to bring your ideas to life and create solutions 
                that exceed expectations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => {
                    const element = document.querySelector('#contact')
                    if (element) element.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-xl transition-all duration-200 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Start a Conversation
                </button>
                <a
                  href="mailto:alamin20192019@gmail.com"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-4 px-8 rounded-xl transition-all duration-200 text-lg"
                >
                  Send Email
                </a>
                <a
                  href="https://www.linkedin.com/in/alamin-hossain-751a74b2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-4 px-8 rounded-xl transition-all duration-200 text-lg"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
