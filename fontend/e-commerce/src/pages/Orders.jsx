import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import CartTotal from '../components/CartTotal';
import axios from 'axios';

const Orders = () => {
  const {backendUrl, token, currency} = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);

  const loadOrderData = async ()=>{
    try{
      
      if(!token){
        return null
      }
      const response = await axios.post(backendUrl + '/api/order/userorders',{}, {headers:{token}})
      if(response.data.success){
        let allOrderItem = []
        
        response.data.orders.map((order)=>{
         
          order.items.map((item)=>{
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            allOrderItem.push(item) 
           })
        })
        
        setOrderData(allOrderItem.reverse())
      }
    }
    catch(error){
       console.log(error)
    }
  }

  useEffect(()=>{
    loadOrderData();
  },[token])

  return (
    <div className='flex'>
      {/*--righ--*/}

       <div className='flex flex-col w-full'> 
          {
            orderData.map((item,index)=>(
              <div className="grid grid-cols-[4fr_3fr_1fr] items-center border-b-2">
              <div key={index} className="flex gap-5 items-center  py-4 mb-2 ml-10">
                <img  src={item.image} style={{width:"100px"}} /> 
                <div className="flex flex-col gap-3">
                  <p>{currency}{item.price}</p> 
                  <p>Quantity : {item.quantity}</p> 
                  <p> Size : {item.size} </p>
                  <p>Date : {new Date(item.date).toDateString()}</p>
                  <p>Payment {item.paymentMethod} </p>
                </div>                 
              </div>
              <div className="flex w-auto items-center gap-2">
                 <p className='w-2 h-2 rounded-full bg-green-700'></p>
                 <p> {item.status}</p>
              </div>
              <div className="">
                <button onClick={loadOrderData} className='border border-gray-500 px-4 py-2 '> Track Out </button>
              </div>
              </div>
              )       
          )             
          }
    
       </div>
       
    </div>
  )
}

export default Orders
