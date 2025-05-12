import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';

const CartTotal = () => {
    const {currency, delivery, getCartAmount } = useContext(ShopContext);

  return (
    <div className='mr-3'>
        <div className="">
         <Title text1={"CART"} text2={"TOTAL"} />

       <div className="flex justify-between"> 
             <p> Subtotal</p>
            <p>{currency} {getCartAmount()}.00 </p>
        </div>
        <hr />
       

        <div className="flex justify-between">
            <p> Shopping fee</p>
            <p>{currency} {delivery} </p>
        </div>
        <hr />
       

        <div className="flex justify-between">
            <b> Total </b>
            <b>{currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery} </b>
        </div>

        
       
     
     </div>
    </div>
  )
}

export default CartTotal
