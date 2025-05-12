import React from 'react'
import logo from '../assets/logo.avif'

const Navbar = ({setToken}) => {
  return (
    <div className='flex justify-between items-center'>
         <img className='w-[max(10%,8px)]' src={logo} alt='' />
         <button onClick={()=>setToken('')} className='bg-gray-500 rounded-full px-2 py-2 sm:px-7 sm:py-2 items-center text-white text-xl'> LOG OUT </button>
    </div>
  )
}

export default Navbar

