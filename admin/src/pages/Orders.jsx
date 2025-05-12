import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import parcel from '../assets/parcel.png'
import { currency } from '../App'

const Orders = ({token}) => {

  const [orders, setOrders] = useState([])

  const fetchAllOrders = async()=>{
    if(!token){
      return null;
    }
   try {
    const response = await axios.post(backendUrl + '/api/order/list',{}, {headers:{token}})
    if(response.data.success){
    setOrders(response.data.orders)
    }else{
      toast.error(response.data.message    
      )
    }
  } catch (error) {
     toast.error(error.message)
   }
  }

  const statusHandler = async (event, orderId)=>{
    try {
      const response = await axios.post(backendUrl + '/api/order/status',{orderId, status: event.target.value}, {headers:{token}})
   if(response.data.success){
    await fetchAllOrders()
   }
    } catch (error) {
      console.log(error)
      toast.error(response.error.message)
    }
  }

  useEffect(()=>{
   fetchAllOrders()
  },[token])


  return (
    <div>
       <h3> Order Page</h3>
      
      <div >
         {
          orders.map((order,index)=>(
            <div key={index} className='grid grid-cols-[1fr_2fr_2fr_1fr_1fr_1fr] items-center mb-4 border border-gay-400 p-5'>
               <img src={parcel} alt='' />
               <div >
              {
                order.items.map((item, index)=>{
                  if(index === order.items.length - 1){
                    return <p key={index}> {item.name} X {item.quantity}<span>{item.size} </span> </p>
                  }else{
                    return <p key={index}> {item.name} X {item.quantity}<span>{item.size} </span> </p>
                  }
                })
              }
              
              <p> {order.address.firstName + " " + order.address.lastName} </p>
             <div>
                <p> {order.address.street + ", " } </p>
                <p> {order.address.city + ", " + order.address.state + ", " + order.address.country + ", " + order.address.zipcode} </p>
             </div>
             <p>{order.address.phone}</p>
             </div>
              <div>
                 <p>Items : {order.items.length}</p>
                 <p> Method : {order.paymentMethod}</p>
                 <p> Payment:{order.payment ? "Done" : "Pending "}</p>
                 <p> Date : {new Date(order.date).toLocaleDateString()}</p>    
              </div>
              <p>{currency}{order.amount}</p>
              <select onChange={(event)=>statusHandler(event, order._id)} value={order.status}>
                <option> Order Placed </option>
                <option> Packing </option>
                <option> Shipped </option>
                <option> Our of Delivery </option>
                <option> Delivery </option>
              </select>
              
            </div>
           
          ))}
       
      </div>
    </div>
  )


}

export default Orders
