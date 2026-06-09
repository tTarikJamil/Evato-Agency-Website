import React from 'react'
import HeadingSection from '../../components/HeadingSection'
import { FaLinkedinIn, FaTwitter, FaInstagram, FaFacebookF } from "react-icons/fa";
import { Link } from 'react-router';

const teamMembers = [
  { id: 1, image: "/images/members/person1.png", name: "John Doe", role: "CEO & Founder", linkedIn: "https://linkedin.com", twitter: "https://twitter.com", instagram: "https://instagram.com", facebook: "https://facebook.com" },
  { id: 2, image: "/images/members/person2.png", name: "Jane Smith", role: "Chief Technology Officer", linkedIn: "https://linkedin.com", twitter: "https://twitter.com", instagram: "https://instagram.com", facebook: "https://facebook.com" },
  { id: 3, image: "/images/members/person3.png", name: "Mark Johnson", role: "Lead Designer", linkedIn: "https://linkedin.com", twitter: "https://twitter.com", instagram: "https://instagram.com", facebook: "https://facebook.com" },
  { id: 4, image: "/images/members/person4.png", name: "Emily Carter", role: "Senior Developer", linkedIn: "https://linkedin.com", twitter: "https://twitter.com", instagram: "https://instagram.com", facebook: "https://facebook.com" },
]

const socialIcons = [
  { icon: FaLinkedinIn, key: 'linkedIn', color: 'hover:bg-blue-600' },
  { icon: FaTwitter, key: 'twitter', color: 'hover:bg-sky-500' },
  { icon: FaInstagram, key: 'instagram', color: 'hover:bg-pink-500' },
  { icon: FaFacebookF, key: 'facebook', color: 'hover:bg-blue-700' },
]

const TeamSection = () => {
  return (
    <div className='bg-[#F5F5FF]'>
      <div className='section-container'>
        <HeadingSection heading="Meet The Experts Behind Our Success" subheading="Our Team" description="Our talented team brings together diverse expertise to deliver exceptional results." />

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {teamMembers.map((member) => (
            <div key={member.id} className='group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 hover:-translate-y-1'>
              <div className='relative overflow-hidden h-60'>
                <img
                  src={member.image}
                  alt={member.name}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                />
                {/* Social overlay */}
                <div className='absolute inset-0 bg-indigo-900/70 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                  {socialIcons.map(({ icon: Icon, key, color }) => (
                    <Link key={key} to={member[key]} className={`w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white ${color} hover:text-white transition-all duration-200 hover:scale-110`}>
                      <Icon className='text-sm' />
                    </Link>
                  ))}
                </div>
              </div>

              <div className='p-5'>
                <h3 className='text-base font-bold text-gray-900'>{member.name}</h3>
                <p className='text-sm text-indigo-600 font-medium mt-0.5 mb-4'>{member.role}</p>
                <button className='w-full py-2 rounded-xl text-sm font-semibold border-2 border-indigo-100 text-indigo-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-200'>
                  Contact {member.name.split(" ")[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeamSection
