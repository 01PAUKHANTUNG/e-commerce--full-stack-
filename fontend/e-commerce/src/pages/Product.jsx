import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { useParams } from 'react-router';
import star_dull from '../assets/star.png'
import star from '../assets/star-dull.png'
import RelatedProduct from '../components/RelatedProduct';


const Product = () => {
  const {products, currency, addToCart} = useContext(ShopContext);
  const {productId} = useParams();
  const [productData, setProductData] = useState(false)
  const [image, setImage] = useState('')
  const [size, setSize] = useState();

 const fetchProductData =  () =>{
  products.map((item)=>{
    if(item._id === productId){
      setProductData(item)
      setImage(item.image[0])
      return null;
    }
   
  })
 }

 useEffect(()=>{
  fetchProductData()
 },[productId, products])



  return productData ? (
    <div className='my-10 '>
      <div className="flex flex-col sm:flex-row justify-center gap-10 w-9/12 mx-auto">
          <div className="flex justify-center">
              {
                productData.image.map((item,index)=>(
                  <img src={item} key={index} />
                ))
              }
          </div>
     
          <div className="">
              <h2 className='text-4xl mb-3 uppercase'> {productData.name} </h2>
              <div className='flex gap-4'>
                 <img src={star} alt="" />
                 <img src={star} alt="" />
                 <img src={star} alt="" />
                 <img src={star} alt="" />
                 <img src={star_dull} alt="" />
              </div>

              <div className="">
                <p>{currency} {productData.price}</p>
              </div>

              <div className="flex gap-3 mt-4">
                {
                  productData.sizes.map((item, index)=>(
                    <button onClick={()=>setSize(item)}
                    className={`border border-gray-500 px-4 py-2 ${item === size ? "border border-red-500": ''} `} key={index}>{item}</button>
                  ))
                }
              </div>
              <button onClick={()=>addToCart(productData._id, size)} className='my-4 py-3 px-4 bg-gray-900 text-white'> Add To Cart </button>
          </div>
         </div>

          <div className="flex justify-center mt-4">
           <b className='border border-gray-500 py-2 px-3 '>Description </b>
           <p className='border border-gray-500 py-2 px-3 '> Subcription </p>
         </div>

         <div className="flex justify-center mt-4 ">
           <p> kfjasdjfasjdf</p>
           <p>{productData.description} </p>
         </div>

         <RelatedProduct category={productData.category} subCategory={productData.subCategory}/>

    </div>
   
  ) : <div className="opacity-0"> </div>
}

export default Product
