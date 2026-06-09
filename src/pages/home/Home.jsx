import React from 'react'
import HeroSection from './HeroSection'
import ToolSection from './ToolSection'
import CompanyLogos from './CompanyLogos'
import Service from './Service'
import Testimonials from './Testimonials'
import Blogs from './blogs/Blogs'
import TeamSection from './TeamSection'
import Pricing from './Pricing'
import FAQs from './FAQs'
import Newsletter from './Newsletter'

const Home = () => {
  return (
    <>
    <HeroSection/>
    <ToolSection/>
    <CompanyLogos/>
    <Service/>
    <Testimonials/>
    <Blogs/>
    <TeamSection/>
    <Pricing/>
    <FAQs/>
    <Newsletter/>
    </>
  )
}

export default Home