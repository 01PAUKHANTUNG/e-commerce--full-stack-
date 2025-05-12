import React, { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem';

const RelatedProduct = ({category, subCategory}) => {
  
const{products} = useContext(ShopContext);
const [related, setRelated] = useState([]);

const relatedImage = ()=>{
    let productCopy = products.slice();

   if(products.length > 0 ){
     productCopy = productCopy.filter((item)=>item.category === category );
     productCopy = productCopy.filter((item)=>item.subCategory === subCategory);
   }
   setRelated(productCopy);
}

useEffect(()=>(
  relatedImage()
),[products])

  return (
    <div className='my-12'>
    <div className="text-center my-20">
        <Title text1={"RELATED"} text2={'PRODUCTS'} />
    </div>

    <div className=" items-center mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {
            related.map((item, index)=>(
                <ProductItem 
                 key= {index}
                 name  = { item.name}
                 id = {item._id}
                 image = {item.image}
                 price = {item.price}
                />
            ))
        }
    </div>
    </div>
  )
}

export default RelatedProduct
