import React, { useState } from 'react'
import HeadingSection from '../../components/HeadingSection'
import { FiActivity, FiCompass, FiTruck, FiCalendar, FiShield, FiZap } from "react-icons/fi";
import { GrDocumentPerformance, GrBarChart } from "react-icons/gr";

const services = [
  {
    icon: FiCalendar,
    title: "Smart Business Planning",
    description: "Create efficient business strategies with intelligent planning tools that adapt to your needs.",
    color: "bg-violet-50 text-violet-600",
    tag: "Strategy"
  },
  {
    icon: FiCompass,
    title: "Developer-Friendly Solutions",
    description: "Clean architecture and scalable codebase for developers who demand quality.",
    color: "bg-blue-50 text-blue-600",
    tag: "Development"
  },
  {
    icon: FiActivity,
    title: "Responsive Web Design",
    description: "Pixel-perfect, fully responsive design that looks stunning across every device.",
    color: "bg-pink-50 text-pink-600",
    tag: "Design"
  },
  {
    icon: FiTruck,
    title: "Cloud Integration",
    description: "Secure and blazing-fast cloud-based system integration with enterprise reliability.",
    color: "bg-emerald-50 text-emerald-600",
    tag: "Cloud"
  },
  {
    icon: GrDocumentPerformance,
    title: "Performance Optimization",
    description: "Improve speed, efficiency, and user experience to maximize conversions.",
    color: "bg-amber-50 text-amber-600",
    tag: "Performance"
  },
  {
    icon: GrBarChart,
    title: "Scalable Architecture",
    description: "Future-ready scalable system design built to support your business growth.",
    color: "bg-indigo-50 text-indigo-600",
    tag: "Architecture"
  },
]

const Service = () => {
  const [visibleServices, setVisibleServices] = useState(4)

  return (
    <div className='section-container'>
      <HeadingSection
        heading="Creative Web Design & Digital Solutions"
        subheading="Services"
        description="We build modern scalable digital solutions for growing businesses."
      />

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12'>
        {services.slice(0, visibleServices).map((service, index) => (
          <div
            key={index}
            className='group relative flex flex-col p-8 bg-white rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 cursor-pointer'
          >
            <span className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-6'>{service.tag}</span>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${service.color} mb-6 group-hover:scale-110 transition-transform duration-200`}>
              <service.icon className='text-2xl' />
            </div>
            <h3 className='text-lg font-bold text-gray-900 mb-3'>{service.title}</h3>
            <p className='text-gray-500 text-sm leading-relaxed flex-1'>{service.description}</p>
            <div className='mt-6 flex items-center gap-1.5 text-indigo-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity'>
              Learn more
              <svg className='w-4 h-4 group-hover:translate-x-1 transition-transform' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 8l4 4m0 0l-4 4m4-4H3' />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {visibleServices < services.length && (
        <div className='text-center'>
          <button
            onClick={() => setVisibleServices(prev => prev + 2)}
            className='btn-outline-custom inline-flex items-center gap-2'
          >
            Load More Services
            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

export default Service
