import React, { useState } from 'react'
import { FiArrowRight } from "react-icons/fi";
import { FaRegCirclePlay } from "react-icons/fa6";
import bannerImg from "../../assets/banner.png"

const stats = [
  { value: "10K+", label: "Happy Clients" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "150+", label: "Projects Done" },
]

const HeroSection = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className='bg-linear-to-br from-[#F5F5FF] via-white to-[#EEF2FF]'>
      <div className='max-w-screen-2xl container mx-auto py-20 px-5 flex flex-col lg:flex-row justify-between items-center'>

        {/* Left */}
        <div className='lg:w-1/2 text-center lg:text-left'>
          <div className='inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-indigo-100'>
            <span className='w-2 h-2 rounded-full bg-indigo-500 animate-pulse'></span>
            Trusted by 10,000+ businesses
          </div>

          <h1 className='text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 mb-5 leading-tight' style={{fontFamily: "'Syne', sans-serif"}}>
            Creative Web Design{' '}
            <span className='gradient-text'>For Businesses</span>
          </h1>

          <p className='text-lg text-gray-500 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0'>
            Join thousands of businesses already growing with our solutions. Let's help you take your business to the next level!
          </p>

          <div className='flex flex-col sm:flex-row justify-center gap-3 lg:justify-start mb-12'>
            <button className='btn-primary-custom flex justify-center items-center gap-2'>
              Get Started Free <FiArrowRight className="text-base" />
            </button>
            <button
              onClick={() => setShowModal(true)}
              className='flex justify-center items-center gap-2 px-6 py-3 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 border-2 border-gray-200 transition-all duration-200'
            >
              <FaRegCirclePlay className='text-indigo-600 text-xl' />
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className='flex justify-center lg:justify-start gap-8 pt-6 border-t border-gray-100'>
            {stats.map((stat, i) => (
              <div key={i} className='text-center lg:text-left'>
                <div className='text-2xl font-bold text-gray-900'>{stat.value}</div>
                <div className='text-xs text-gray-500 mt-0.5'>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className='lg:w-1/2 flex justify-center lg:justify-end'>
          <div className='relative'>
            {/* Decorative blobs */}
            <div className='absolute -top-6 -left-6 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-60'></div>
            <div className='absolute -bottom-6 -right-6 w-40 h-40 bg-purple-100 rounded-full blur-3xl opacity-60'></div>

            <div className='relative group cursor-pointer' onClick={() => setShowModal(true)}>
              <img
                src={bannerImg}
                alt="Agency banner"
                className='rounded-2xl shadow-2xl shadow-indigo-100/50 relative z-10 max-w-full lg:max-w-lg'
              />
              {/* Play overlay */}
              <div className='absolute inset-0 flex items-center justify-center z-20 rounded-2xl bg-indigo-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                <div className='w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl'>
                  <FaRegCirclePlay className='text-indigo-600 text-3xl ml-0.5' />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className='absolute -bottom-4 -left-4 z-30 bg-white rounded-xl px-4 py-3 shadow-lg border border-gray-100 flex items-center gap-3'>
              <div className='w-10 h-10 bg-green-100 rounded-full flex items-center justify-center'>
                <svg className='w-5 h-5 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' />
                </svg>
              </div>
              <div>
                <p className='text-xs text-gray-500'>Revenue Growth</p>
                <p className='text-sm font-bold text-gray-900'>+128% this year</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showModal && (
        <div className='fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 animate-[fadeIn_0.2s_ease]' onClick={() => setShowModal(false)}>
          <div className='bg-white p-2 rounded-2xl shadow-2xl relative max-w-2xl w-full mx-4' onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowModal(false)} className='absolute -top-3 -right-3 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition z-10 text-sm'>✕</button>
            <iframe className='w-full aspect-video rounded-xl' src="https://www.youtube.com/embed/g7xkVEWrX8E?si=AmHg0vQGDsoatuEO&autoplay=1" title="Demo video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      )}
    </div>
  )
}

export default HeroSection
