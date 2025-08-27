'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Building, Globe, Star } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      company: 'SIMEC Group',
      position: 'Senior Full-Stack Developer (Team Leader)',
      duration: 'Apr 2020 - Present',
      location: 'Dhaka, Bangladesh',
      type: 'Full-time',
      description: 'Leading full-stack development team and building scalable web applications with modern backend technologies.',
      achievements: [
        'Led development of 150+ full-stack projects using React, Next.js, Node.js, and Laravel',
        'Architected and built RESTful APIs and GraphQL endpoints with Express.js and NestJS',
        'Implemented real-time features with Socket.io, WebRTC, and Laravel WebSockets',
        'Built e-commerce platforms, ERP systems, and microservices architecture',
        'Mentored junior developers and conducted code reviews for both frontend and backend',
        'Optimized database performance with MongoDB, PostgreSQL, and MySQL',
        'Implemented CI/CD pipelines and Docker containerization for deployment'
      ],
      technologies: ['React.js', 'Next.js', 'Node.js', 'NestJS', 'Laravel', 'MongoDB', 'PostgreSQL', 'TypeScript', 'Tailwind CSS', 'Docker']
    },
    {
      company: 'OK2StandUP',
      position: 'Full-Stack Developer',
      duration: 'Sep 2024 - May 2025',
      location: 'Remote',
      type: 'Part-time',
      description: 'Developed full-stack applications using Angular and modern backend technologies.',
      achievements: [
        'Built responsive user interfaces with Angular and AngularJS',
        'Developed RESTful APIs using Node.js and Express.js',
        'Collaborated with international development teams',
        'Implemented modern UI/UX design patterns',
        'Optimized application performance and accessibility',
        'Integrated third-party services and payment gateways'
      ],
      technologies: ['Angular', 'AngularJS', 'Node.js', 'Express.js', 'TypeScript', 'HTML/CSS', 'JavaScript', 'MongoDB']
    },
    {
      company: 'Venus IT Limited',
      position: 'Senior Full-Stack Developer',
      duration: 'Mar 2022 - Sep 2023',
      location: 'Dhaka, Bangladesh',
      type: 'Full-time',
      description: 'Developed full-stack web applications and led development initiatives with modern backend frameworks.',
      achievements: [
        'Developed enterprise-level applications using Laravel and React.js',
        'Built scalable REST APIs with Laravel Sanctum and JWT authentication',
        'Led development team of 5+ developers across frontend and backend',
        'Implemented modern development practices and CI/CD pipelines',
        'Delivered projects on time with high client satisfaction',
        'Optimized database queries and implemented caching strategies',
        'Integrated payment gateways and third-party services'
      ],
      technologies: ['React.js', 'Node.js', 'Laravel', 'MySQL', 'Redis', 'JavaScript', 'Git', 'Docker']
    },
    {
      company: '2 A IT',
      position: 'Software Engineer',
      duration: 'Dec 2017 - Apr 2020',
      location: 'Dhaka, Bangladesh',
      type: 'Full-time',
      description: 'Developed full-stack web applications using Laravel and modern frontend technologies.',
      achievements: [
        'Built inventory management systems and ERP solutions with Laravel',
        'Developed e-commerce platforms with payment integration and admin panels',
        'Created HR management systems for government organizations',
        'Implemented secure authentication and authorization systems',
        'Optimized database queries and application performance',
        'Built RESTful APIs for mobile applications',
        'Implemented real-time notifications and reporting systems'
      ],
      technologies: ['Laravel', 'Vue.js', 'MySQL', 'PHP', 'CodeIgniter', 'JavaScript', 'Bootstrap', 'Redis']
    },
    {
      company: 'Techcloud Ltd',
      position: 'Junior Full-Stack Developer',
      duration: 'Mar 2017 - Nov 2017',
      location: 'Dhaka, Bangladesh',
      type: 'Full-time',
      description: 'Started career with PHP development and learned modern web technologies.',
      achievements: [
        'Developed blog platforms with social login integration',
        'Built e-commerce sites with admin dashboards and payment systems',
        'Implemented image processing and filtering features',
        'Created user authentication and profile management systems',
        'Learned modern development practices and tools',
        'Built RESTful APIs for mobile applications',
        'Implemented database optimization and caching strategies'
      ],
      technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'CSS', 'HTML', 'jQuery', 'Bootstrap']
    }
  ]

  return (
    <section id="experience" className="section-padding bg-white">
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
            <Building className="w-5 h-5 mr-2" />
            Full-Stack Experience
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Professional Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Over 8 years of experience building innovative full-stack web solutions and leading development teams 
            across various industries and company sizes. Expert in both frontend and backend technologies.
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline connector */}
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 to-gray-200"></div>
              )}
              
              <div className="flex items-start space-x-6">
                {/* Timeline dot */}
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                  <Building className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 border border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {exp.position}
                      </h3>
                      <div className="flex items-center space-x-4 text-gray-600">
                        <div className="flex items-center">
                          <Building className="w-4 h-4 mr-2" />
                          <span className="font-semibold">{exp.company}</span>
                        </div>
                        <div className="flex items-center">
                          <Globe className="w-4 h-4 mr-2" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2 mt-4 sm:mt-0">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        {exp.duration}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        exp.type === 'Full-time' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {exp.type}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {exp.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-blue-600" />
                      Key Achievements:
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-gray-700">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-white text-blue-600 rounded-full text-sm font-medium border border-blue-200 hover:bg-blue-50 transition-colors duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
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
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-black opacity-10"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full translate-y-12 -translate-x-12"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6">
                Full-Stack Expertise Across Multiple Industries
              </h3>
              <p className="text-blue-100 mb-8 max-w-3xl mx-auto text-lg leading-relaxed">
                I've worked with companies of all sizes, from startups to enterprise organizations, 
                gaining valuable experience in various domains including e-commerce, ERP systems, 
                healthcare, education, and government applications. Expert in both frontend and backend development.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">8+</div>
                  <div className="text-sm text-blue-100">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">150+</div>
                  <div className="text-sm text-blue-100">Projects Delivered</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">25+</div>
                  <div className="text-sm text-blue-100">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">8+</div>
                  <div className="text-sm text-blue-100">Companies</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
