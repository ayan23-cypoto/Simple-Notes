
import React from 'react'
import { shareTech } from './Fonts'
import CallToAction from './CallToAction'

const Hero = () => {
  return (
    <div className='py-4 md:py-12 flex flex-col gap-8 sm:gap-10'>
      {/*Heading*/}
      <h1 className={` ${shareTech.className} text-5xl sm:text-6xl md:text-7xl text-center`}> Don't want <span className='textGradient'> thoughts </span> to leave your head unattended?</h1>
      <p className={`text-lg sm:text-xl md:text-2xl mx-auto text-center max-w-[600px] ${shareTech.className}`}>Make notes — Write <span className='textGradient'>Stories</span></p>
      <CallToAction/>
    </div>
  )
}

export default Hero