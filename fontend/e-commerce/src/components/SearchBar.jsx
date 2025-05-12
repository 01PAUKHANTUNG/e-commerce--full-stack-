import React, { useContext, useEffect, useState } from 'react'
import cross from '../assets/cross.png'
import { ShopContext } from '../context/ShopContext'
import { useLocation } from 'react-router';

const SearchBar = () => {

    const {search, setSearch, showSearch,setShowSearch} = useContext(ShopContext);
    const location = useLocation();
    const [visible, setVisible] = useState();

    useEffect(()=>{
        if(location.pathname.includes('collection')){
            setVisible(true);
        }
        else{
            setVisible(false);
        }
},
    [location]);

useEffect(()=>{
    console.log(search);
    
},[search])

  return showSearch && visible ? (
    <div>
       <div className="border-t border-b bg-inherit">
          <div className="inline-flex py-4 w-full items-center justify-center">
            <input type="text" onChange={(e)=>setSearch(e.target.value)} className='w-1/3 h-9 rounded-full px-4 py-4 border outline-none border-gray-600 '/>
            <img src={cross} onClick={()=>setShowSearch(false)} className='cursor-pointer' alt='' />

          </div>
       </div>
    </div>
  ):null
}

export default SearchBar
