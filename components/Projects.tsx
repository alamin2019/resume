'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Globe } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Restaurant Management System',
      description: 'Full-stack restaurant management platform built with Next.js frontend and Laravel backend. Features order tracking, menu management, and real-time updates.',
      image: '/api/placeholder/400/250',
      technologies: ['Next.js', 'Laravel', 'React', 'PHP', 'MySQL', 'Tailwind CSS'],
      features: ['Order management', 'Menu customization', 'Real-time tracking', 'Admin dashboard', 'User authentication'],
      liveUrl: 'https://resto-f.vercel.app/',
      githubUrl: '#',
      category: 'Restaurant Management'
    },
    {
      title: 'Cofounderslab',
      description: 'Real-time chat and advisor platform with Socket.io integration, featuring dashboards and real-time communication.',
      image: '/api/placeholder/400/250',
      technologies: ['React.js', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind CSS'],
      features: ['Real-time chat', 'User dashboards', 'Advisor matching', 'Live notifications'],
      liveUrl: 'https://cofounderslab.com',
      githubUrl: '#',
      category: 'Social Platform'
    },
    {
      title: 'Chaadride',
      description: 'Live ride booking and tracking application using WebSockets and Tailwind-based UI for seamless user experience.',
      image: '/api/placeholder/400/250',
      technologies: ['React.js', 'Node.js', 'WebSockets', 'MongoDB', 'Tailwind CSS'],
      features: ['Live ride booking', 'Real-time tracking', 'User management', 'Payment integration'],
      liveUrl: 'https://chaadride.com',
      githubUrl: '#',
      category: 'Transportation'
    },
    {
      title: 'Zeework',
      description: 'Freelancer job portal with messaging and bidding features built using React and Next.js.',
      image: '/api/placeholder/400/250',
      technologies: ['React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'TypeScript'],
      features: ['Job posting', 'Freelancer profiles', 'Messaging system', 'Bidding system'],
      liveUrl: 'https://zeework.com',
      githubUrl: '#',
      category: 'Freelance Platform'
    },
    {
      title: 'MBE Dashboard',
      description: 'Dynamic academic KPI monitoring system using React charts and filters for educational institutions.',
      image: '/api/placeholder/400/250',
      technologies: ['React.js', 'Chart.js', 'Node.js', 'MySQL', 'Bootstrap'],
      features: ['KPI monitoring', 'Data visualization', 'Academic tracking', 'Report generation'],
      liveUrl: 'https://mbe.gov.bd',
      githubUrl: '#',
      category: 'Education'
    },
    {
      title: 'Hospital Monitoring',
      description: 'Real-time dashboard for hospital device monitoring using React and SCSS for healthcare management.',
      image: '/api/placeholder/400/250',
      technologies: ['React.js', 'SCSS', 'Node.js', 'WebSockets', 'Real-time data'],
      features: ['Device monitoring', 'Real-time alerts', 'Patient tracking', 'Healthcare analytics'],
      liveUrl: '#',
      githubUrl: '#',
      category: 'Healthcare'
    },
    {
      title: 'E-commerce Platform (Eboner)',
      description: 'Full-featured e-commerce site with user authentication, product management, and payment integration.',
      image: '/api/placeholder/400/250',
      technologies: ['Laravel', 'Vue.js', 'MySQL', 'Payment Gateway', 'Admin Dashboard'],
      features: ['Product catalog', 'Shopping cart', 'User authentication', 'Payment processing'],
      liveUrl: '#',
      githubUrl: '#',
      category: 'E-commerce'
    }
  ]

  return (
    <section id="projects" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Here are some of the key projects I've worked on, showcasing my expertise in full-stack development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200"
            >
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                  <span className="text-primary-600 text-lg font-medium">{project.title}</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-xs text-gray-600">
                        <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  {project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.githubUrl !== '#' && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              More Projects Available
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              I've worked on over 100 projects across various domains. Each project has helped me 
              develop new skills and solve unique challenges in web development.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">20+</div>
                <div className="text-sm text-gray-600">E-commerce</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">15+</div>
                <div className="text-sm text-gray-600">ERP Systems</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">25+</div>
                <div className="text-sm text-gray-600">Web Apps</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">10+</div>
                <div className="text-sm text-gray-600">Full-Stack</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
