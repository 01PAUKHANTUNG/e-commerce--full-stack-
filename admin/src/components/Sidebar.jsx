import React from 'react'
import {NavLink} from 'react-router-dom'
import add from '../assets/add.png'
import list from '../assets/list.png'

const Sidebar = () => {
  return (
    <div className='w-[18%] border border-r-2 min-h-screen'>
      <div className="flex flex-col gap-3 pl-[20%] py-6 ">

        <NavLink className='flex gap-3 items-center py-2 px-2 border border-gray-300 border-r-0 rounded-1' to='/adds'>
             <img src={add} className='w-8' alt='' />
             <p className='hidden md:block'> Items </p>
        </NavLink>

        <NavLink className='flex gap-3 items-center py-2 px-2 border border-gray-300 border-r-0 rounded-1' to='/lists'>
             <img src={list} className='w-8' alt='' />
             <p className='hidden md:block'> Lists </p>
        </NavLink>

        <NavLink className='flex gap-3 items-center py-2 px-2 border border-gray-300 border-r-0 rounded-1' to='/orders'>
             <img src={list} className='w-8' alt='' />
             <p className='hidden md:block'> Order </p>
        </NavLink>
       
      </div>
    </div>
  )
}

export default Sidebar
