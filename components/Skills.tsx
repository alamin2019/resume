'use client'

import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: '🎨',
      skills: [
        { name: 'React.js', level: 95, description: 'Advanced React patterns, hooks, context' },
        { name: 'Next.js', level: 90, description: 'SSR, SSG, API routes, middleware' },
        { name: 'Angular', level: 85, description: 'Components, services, RxJS, Angular Material' },
        { name: 'TypeScript', level: 85, description: 'Type safety, interfaces, generics' },
        { name: 'Vue.js', level: 75, description: 'Composition API, Vuex, routing' },
        { name: 'Tailwind CSS', level: 90, description: 'Utility-first, custom components' },
        { name: 'HTML/CSS', level: 95, description: 'Semantic HTML, modern CSS features' }
      ]
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: [
        { name: 'Laravel', level: 85, description: 'MVC architecture, Eloquent ORM, Blade' },
        { name: 'Node.js', level: 90, description: 'Event-driven, non-blocking I/O' },
        { name: 'Express.js', level: 85, description: 'REST APIs, middleware, routing' },
        { name: 'NestJS', level: 80, description: 'Decorators, dependency injection, modules' },
        { name: 'PHP', level: 80, description: 'OOP, namespaces, Composer' },
        { name: 'REST APIs', level: 90, description: 'Design patterns, authentication, validation' },
        { name: 'GraphQL', level: 75, description: 'Schema design, resolvers, subscriptions' }
      ]
    },
    {
      title: 'Databases & DevOps',
      icon: '🗄️',
      skills: [
        { name: 'MongoDB', level: 85, description: 'NoSQL, aggregation, indexing' },
        { name: 'PostgreSQL', level: 80, description: 'ACID compliance, JSON support' },
        { name: 'MySQL', level: 75, description: 'Relational design, stored procedures' },
        { name: 'Redis', level: 70, description: 'Caching, sessions, pub/sub' },
        { name: 'Docker', level: 75, description: 'Containerization, Docker Compose' },
        { name: 'Git/GitHub', level: 90, description: 'Version control, CI/CD workflows' },
        { name: 'AWS/Cloud', level: 70, description: 'EC2, S3, Lambda, deployment' }
      ]
    }
  ]

  const fullStackProjects = [
    {
      title: 'Restaurant Management',
      tech: ['Next.js', 'Laravel', 'MySQL', 'Tailwind CSS'],
      description: 'Full-stack restaurant platform with order tracking'
    },
    {
      title: 'E-commerce Platform',
      tech: ['Laravel', 'React', 'PostgreSQL', 'Redis'],
      description: 'Full-stack e-commerce with payment integration'
    },
    {
      title: 'Real-time Chat App',
      tech: ['NestJS', 'React', 'MongoDB', 'WebSockets'],
      description: 'Real-time messaging with user authentication'
    },
    {
      title: 'API Gateway',
      tech: ['Express.js', 'Node.js', 'MongoDB', 'JWT'],
      description: 'Microservices architecture with rate limiting'
    },
    {
      title: 'Admin Dashboard',
      tech: ['Laravel', 'Vue.js', 'MySQL', 'Redis'],
      description: 'Comprehensive admin panel with analytics'
    },
    {
      title: 'Enterprise CRM',
      tech: ['Angular', 'Node.js', 'PostgreSQL', 'Redis'],
      description: 'Customer relationship management system'
    },
    {
      title: 'Healthcare Portal',
      tech: ['Next.js', 'Laravel', 'MySQL', 'Redis'],
      description: 'Patient management and appointment system'
    },
    {
      title: 'Financial Dashboard',
      tech: ['React', 'NestJS', 'PostgreSQL', 'Redis'],
      description: 'Real-time financial data visualization'
    },
    {
      title: 'Learning Management',
      tech: ['Angular', 'Laravel', 'MySQL', 'WebSockets'],
      description: 'Online education platform with video streaming'
    }
  ]

  return (
    <section id="skills" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Full-Stack Technical Skills
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            As a full-stack developer with 8+ years of experience, I've mastered both frontend and backend technologies to build complete, scalable web applications.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="text-xl font-bold text-gray-900">
                  {category.title}
                </h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="group cursor-pointer"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600 transition-colors duration-200">
                        {skill.name}
                      </span>
                      <span className="text-sm text-primary-600 font-medium">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {skill.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full-Stack Project Examples */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Full-Stack Project Examples
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fullStackProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border-l-4 border-primary-500 hover:border-primary-600"
              >
                <h4 className="text-lg font-bold text-gray-900 mb-3">{project.title}</h4>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium hover:bg-primary-200 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Additional Technologies & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Redux Toolkit', 'React Query', 'SWR', 'Jest', 'React Testing Library',
              'WebSockets', 'Socket.io', 'JWT Authentication', 'OAuth 2.0', 'OAuth 2.0',
              'SEO Optimization', 'Performance Optimization', 'Responsive Design', 
              'Progressive Web Apps', 'Microservices', 'CI/CD', 'GitHub Actions',
              'Postman', 'Insomnia', 'Swagger/OpenAPI', 'Laravel Sanctum', 'Passport',
              'Angular Material', 'RxJS', 'NgRx', 'Angular CLI', 'Angular Universal'
            ].map((tech, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium hover:bg-primary-200 transition-colors duration-200 cursor-pointer hover:scale-105"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
