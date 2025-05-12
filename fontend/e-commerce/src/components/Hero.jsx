import React from 'react'
import background from '../assets/background cover.jpg'

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row gap:4 w-5/6 mx-auto border border-gray-500 mt-3 justify-center items-center' >
        <div className='w-1/2 px-6 py-6'>
            <p className='w-8 bg-black h-[1.5px]'></p>
            <h2 className='prata-regular text-6xl sm:text-8xl'> Explore here</h2>
            <p className='w-8 bg-black h-[1.5px]'></p>
        </div>
        <div className='w-1/2 px-6 py-6'>
            <img src={background} alt='' />
        </div>
       
    </div>
  )
}

export default Hero
