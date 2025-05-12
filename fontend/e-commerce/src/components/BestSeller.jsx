import React, { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem';

const BestSeller = () => {

    const {products} = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(()=>{
         const bestProduct = products.filter((item)=>(item.bestseller))
         setBestSeller(bestProduct.slice(0,5))
    },[products])


  return (
    <div>
       <Title text1={"Best"} text2={"Seller"}/>

    <div className="grid w-5/6 mx-auto sm:grid-cols-3 md:grid-cols-4 sm:gap-3 lg:grid-cols-5 justify-center items-center mt-5">
    {
            bestSeller.map((item, key)=>{
            return  <ProductItem 
                key={key}
                id={item._id}
                name = {item.name}
                image = {item.image}
                price = {item.price}
                />
            })
        }
    </div>
    </div>
  )
}

export default BestSeller
