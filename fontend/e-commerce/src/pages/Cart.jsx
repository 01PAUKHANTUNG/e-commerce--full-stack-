import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import bin from '../assets/bin.png'
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';

const Cart = () => {
const {products, cartItems,currency, updateQuantity, navigate} = useContext(ShopContext);
const [data, setData] = useState([]);



useEffect(()=>{

  if(products.length> 0){
      
  let tempData = [];
  for(const items in cartItems){
    for(const item in cartItems[items]){
      if(cartItems[items][item]>0){
        tempData.push({
          id : items,
          size : item,
          quantity : cartItems[items][item]
        })
      }
      
    }
  }
  setData(tempData);
  }

},[cartItems, products]);




  return (
    <div className='border-t flex flex-col'>
      <div className="my-9 items-center mx-auto ">
               <Title text1={"Your"} text2={"Cart"}/>
      </div>
    {
      data.map((item, index)=>{
        const da = products.find((pro)=> pro._id === item.id)

        return(   
          <div key={index} className=' w-full border-b-2 py-2 '>
            
          <div className='w-full grid grid-cols-[4fr_1fr_1fr_1fr_1fr] items-center mb-2 gap-2'  >
              <img src={da.image} />
              <p>{currency}{da.price} </p>
              <p>{item.size} </p>

              <div className="">
                  <input type='number' onChange={(e)=>e.target.value === '' || e.target.value === 0 ? null : updateQuantity(item.id, item.size, Number(e.target.value))} className='border w-10' defaultValue={item.quantity}/>
              </div>
              
              <div className="">
                 <img src={bin} onClick={()=>updateQuantity(item.id, item.size, 0)} className='w-10 cursor-pointer'/>
              </div>
              
            </div>
          </div>     
        )
      })  
    }
    
    <div className="flex justify-end my-8 ">
       <CartTotal />
    </div>
       <div className="flex mt-5 my-8 justify-end">
            <button onClick={()=>navigate('/place-order')} className='py-2 px-4 bg-gray-500 text-white'> PROCEED TO CHECKOUT </button>
        </div>
        
    </div>
    
  )
}

export default Cart
