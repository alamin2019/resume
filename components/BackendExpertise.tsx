'use client'

import { motion } from 'framer-motion'
import { Server, Database, Shield, Zap, Globe, Code, Cpu, Lock } from 'lucide-react'

const BackendExpertise = () => {
  const backendCategories = [
    {
      title: 'PHP & Laravel',
      icon: <Code className="w-8 h-8 text-orange-600" />,
      description: 'Expert in Laravel framework with modern PHP development',
      skills: [
        'Laravel 10+ with modern PHP 8+ features',
        'Eloquent ORM and database relationships',
        'Laravel Sanctum & Passport for authentication',
        'Blade templating and component system',
        'Artisan CLI and custom commands',
        'Queue jobs and background processing',
        'Laravel WebSockets for real-time features',
        'API development with resource classes'
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Node.js & Express',
      icon: <Server className="w-8 h-8 text-green-600" />,
      description: 'Building scalable APIs and microservices with Node.js',
      skills: [
        'Express.js framework with middleware architecture',
        'RESTful API design and implementation',
        'JWT authentication and authorization',
        'Rate limiting and security middleware',
        'File upload and processing',
        'WebSocket integration with Socket.io',
        'Error handling and validation',
        'Performance optimization and caching'
      ],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'NestJS Framework',
      icon: <Cpu className="w-8 h-8 text-red-600" />,
      description: 'Enterprise-grade applications with TypeScript and decorators',
      skills: [
        'Decorator-based architecture',
        'Dependency injection and modules',
        'Guards and interceptors',
        'Custom pipes and validators',
        'Microservices architecture',
        'GraphQL with code-first approach',
        'Testing with Jest and supertest',
        'OpenAPI documentation with Swagger'
      ],
      color: 'from-red-500 to-pink-500'
    },
    {
      title: 'Databases & Caching',
      icon: <Database className="w-8 h-8 text-blue-600" />,
      description: 'Expert in both SQL and NoSQL database systems',
      skills: [
        'MySQL/PostgreSQL with optimization',
        'MongoDB aggregation and indexing',
        'Redis for caching and sessions',
        'Database design and normalization',
        'Query optimization and performance tuning',
        'Database migrations and seeding',
        'Connection pooling and management',
        'Backup and recovery strategies'
      ],
      color: 'from-blue-500 to-indigo-500'
    }
  ]

  const additionalBackendSkills = [
    {
      category: 'API Development',
      skills: ['REST APIs', 'GraphQL', 'OpenAPI/Swagger', 'API Versioning', 'Rate Limiting', 'CORS Configuration']
    },
    {
      category: 'Security & Authentication',
      skills: ['JWT Tokens', 'OAuth 2.0', 'Role-based Access Control', 'API Security', 'Input Validation', 'SQL Injection Prevention']
    },
    {
      category: 'Performance & Scalability',
      skills: ['Caching Strategies', 'Load Balancing', 'Horizontal Scaling', 'Database Optimization', 'CDN Integration', 'Microservices']
    },
    {
      category: 'DevOps & Deployment',
      skills: ['Docker Containerization', 'CI/CD Pipelines', 'AWS/Cloud Deployment', 'Environment Management', 'Monitoring & Logging', 'Backup Strategies']
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6"
          >
            <Server className="w-5 h-5 mr-2" />
            Backend Development
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Backend Development Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Specialized in building robust, scalable backend systems using modern frameworks and best practices. 
            Expert in Laravel, Node.js, NestJS, and database architecture.
          </p>
        </motion.div>

        {/* Main Backend Categories */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {backendCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
                <div className="flex items-center space-x-4">
                  {category.icon}
                  <div>
                    <h3 className="text-2xl font-bold">{category.title}</h3>
                    <p className="text-white/90">{category.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-3 group-hover:text-blue-600 transition-colors duration-200"
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Backend Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Additional Backend Skills & Technologies
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalBackendSkills.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">
                  {category.category}
                </h4>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="text-sm text-gray-600 text-center px-3 py-1 bg-gray-50 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 cursor-pointer"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Backend Project Examples */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8">
            Backend Project Examples
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Restaurant Management',
                description: 'Laravel backend with Next.js frontend for comprehensive restaurant operations',
                tech: ['Laravel', 'Next.js', 'MySQL', 'REST API', 'Authentication']
              },
              {
                title: 'E-commerce Backend',
                description: 'Laravel-based API with payment integration, inventory management, and order processing',
                tech: ['Laravel', 'MySQL', 'Redis', 'Stripe API', 'Queue Jobs']
              },
              {
                title: 'Real-time Chat API',
                description: 'NestJS WebSocket server with user authentication and message persistence',
                tech: ['NestJS', 'WebSockets', 'MongoDB', 'JWT', 'Redis']
              },
              {
                title: 'Microservices Gateway',
                description: 'Express.js API gateway with rate limiting, authentication, and service discovery',
                tech: ['Node.js', 'Express', 'Redis', 'JWT', 'Docker']
              },
              {
                title: 'Financial Analytics API',
                description: 'High-performance data processing API with real-time calculations and caching',
                tech: ['Laravel', 'PostgreSQL', 'Redis', 'Queue Jobs', 'WebSockets']
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-blue-500 hover:border-blue-600"
              >
                <h4 className="text-lg font-bold text-gray-900 mb-3">{project.title}</h4>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-200 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BackendExpertise
