import React from 'react'
import Title from '../components/Title'
import home from '../assets/home3.jpg'

const Contact = () => {
  return (
    <div className='flex flex-col justify-center my-4'>
      <Title text1={"Contact"} text2={"Us"}/>

      <div className="flex justify-center mt-5 gap-8">
        <div className="">
           <img src={home} alt='' />
        </div>

        <div className="flex flex-col gap-4 ">
           <p className='font-medium text-2xl'> Our Stock </p>
           <p> 54709 Willins Station State 356, Tedim</p>
           <p> Tel : (95) 999-2342</p>
           <p> Email : admin@gamil.com </p>
           <button className='py-2 px-4 border-2 border-black bg-transparent hover:bg-black hover:text-white transition-all duration-500'>Explore Job</button>
        </div>
        
      </div>
      
    </div>
  )
}

export default Contact
