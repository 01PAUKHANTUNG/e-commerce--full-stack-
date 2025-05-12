import React, { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem';

const LatestCollection = () => {
    const {products}  = useContext(ShopContext);
    const [latestCollection, setLatestCollection] = useState([])

    useEffect(()=>{
      setLatestCollection(products.slice(0,10))
    },[products]) 

  return (
    <div className='flex flex-col'>
       <Title text1={'Latest'} text2={'Collection'} />

       <div className="grid w-5/6 mx-auto sm:grid-cols-3  sm:gap-3 md:grid-cols-4 lg:grid-cols-5 justify-center items-center mt-5">
          {
            latestCollection.map((item, i)=>{
              
            return   <ProductItem 
                key={i}
                id={item._id}
                image = {item.image}
                name = {item.name}
                price = {item.price}
                />
            })
          }
       </div>

    

    </div>
  )
}

export default LatestCollection
