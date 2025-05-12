import React, { useContext, useState } from 'react'
import logo from '../assets/logo.avif'
import search from '../assets/search.png'
import cart from '../assets/cart.png'
import account from '../assets/account.png'
import { Link, NavLink } from 'react-router'
import menu from '../assets/menu.png'
import cross from '../assets/cross.png'
import { ShopContext } from '../context/ShopContext'

const Navbar = () => {

  const [visible, setVisible] = useState(false);
  const {setShowSearch, getCartAcount, navigate, token, setToken, setCartItems} = useContext(ShopContext);

const logout = () =>{
  navigate('/login')
  localStorage.removeItem('token')
  setToken('')
  setCartItems({})
}

  return (
    <div className='container w-full flex justify-between items-center mx-auto py-4 px-4 '>
      <div className="">
         <img src={logo} style={{width:"150px"}} alt='' />
      </div>
      
      <div className="">
        <ul className='hidden sm:flex gap-4  sm:gap-2 sm:text-sm'>
          <NavLink to='/' className='relative text-xl'> 
               HOME  
              <hr className='hidden border-none h-[1.5px] bg-blue-500 w-3/4 mx-auto' />
          </NavLink>

          <NavLink to='/collections' className='relative  text-xl'> 
             COLLECTION
             <hr className='hidden border-none h-[1.5px] bg-blue-500 w-3/4 mx-auto' />
          </NavLink>
          
          <NavLink to='/about' className='relative text-xl'> 
              ABOUT
              <hr className='hidden border-none h-[1.5px] bg-blue-500 w-3/4 mx-auto' />
          </NavLink>
          
          <NavLink to='/contact' className='relative text-xl'> 
             CONTACT
             <hr className='hidden border-none h-[1.5px] bg-blue-500 w-3/4 mx-auto' />
          </NavLink>
             
        </ul>
      </div>
   
      <div className="flex gap-8 items-center">
        <img src={search} onClick={()=>setShowSearch(true)} className='cursor-pointer ' alt='' />

        <div className="group relative">
            <img onClick={()=>token ? null: navigate('/login')} src={account} alt='' />

            {/*Dropdown Menu */} 
            {token && <div className="hidden group-hover:block absolute dropdown-menu bg-slate-100 text-gray-500 py-3 px-3 rounded">
              <p className='hover:text-black cursor-pointer'> Profile </p>
              <p onClick={()=>navigate('/orders')} className='hover:text-black cursor-pointer'> Order</p>
              <p onClick={logout} className='hover:text-black cursor-pointer'> Logout</p>
            </div>
             }     
        </div>     

        <Link to='/cart' className='relative'>
            <img src={cart} alt='' />
            <p className='absolute rounded-full bg-red-700 items-center aspect-square right-[-3px]  w-6 text-center leading-4 text-white bottom-[-5px]'>{getCartAcount()}</p>
        </Link>
        <img src={menu} onClick={()=>{setVisible(true)}} className='sm:hidden cursor-pointer' alt='' />
      </div>

      {/*--small screen view--*/}

      
      <div className={`absolute top-0 left-0 sm:hidden flex ${visible ? 'w-full h-full': 'w-0'} flex-col  gap-4 font-medium bg-white  overflow-hidden transition-all`}>
        <div className='flex justify-end'>
           <img src={cross} onClick={()=>{setVisible(false)}} className='w-20' alt="" />
        </div>
        
        <div className=''>
        <div className="">
            <NavLink to='/' onClick={()=>{setVisible(false)}}  className='relative cursor-pointer'>
              Home
            </NavLink>
         </div>
         <div className="">
            <NavLink to='/collections' onClick={()=>{setVisible(false)}}  className='relative cursor-pointer'>
              Collection
            </NavLink>
         </div>
         
         <div className="">
            <NavLink to='/about' onClick={()=>{setVisible(false)}}  className='relative cursor-pointer'>
              About
            </NavLink>
         </div>
         <div className="">
            <NavLink to='/contact' onClick={()=>{setVisible(false)}}  className='relative cursor-pointer'>
              Contact
            </NavLink>
         </div>
         
        </div>
        
     </div>

    </div>
  
  )
}

export default Navbar
