import React, { useContext, useState } from 'react'
import CartTotal from '../components/CartTotal'
import paypal from '../assets/paypal.png'
import visa from '../assets/visa.webp'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'


const PlaceOrder = () => {

  const [method, setMethod ] = useState('stripe');
  const {backendUrl, token, cartItems, setCartItems, getCartAmount, delivery, products, navigate}  = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName :'',
    lastName : '',
    email :'',
    street : '',
    city : '',
    state : '',
    zipcode : '',
    country : '',
    phone : ''
  })

  const onChangeHandle = (event)=> {
    const name = event.target.name;
    const value = event.target.value ;
    setFormData(data=>({...data,[name]:value}))

  }

  const onSubmitHandler = async(event)=>{
    event.preventDefault()
    try {
    
      let orderItems = []
      for(const items in cartItems){
        for(const item in cartItems[items]){
          if(cartItems[items][item]>0){
            
            const itemInfo = structuredClone(products.find(product => product._id === items))
           
            if(itemInfo){
                
              itemInfo.size = item
              
              itemInfo.quantity = cartItems[items][item]
              
              orderItems.push(itemInfo) 
                 
            }
          }

        }
      }
      
      let orderData = {
        address : formData,
        items : orderItems,
        amount :getCartAmount() + delivery
      }

      switch (method){
        //API Calls for COD

        case 'cod':
          const response = await axios.post(backendUrl + '/api/order/place', orderData,{headers:{token}})
          if(response.data.success){
            setCartItems({})
            navigate('/orders')
          }else{
           toast.error(response.data.message)
          }
          break;

          case 'stripe' :
            console.log("Kdfkd")
            const responseStripe = await axios.post(backendUrl + '/api/order/stripe', orderData,{headers:{token}})
            
            console.log(responseStripe.data)
            if(responseStripe.data.success){
              const {session_url} = responseStripe.data
              window.location.replace(session_url)
            }else{
              toast.error(responseStripe.data.message)
            }

            break;

          default:
            break;
      }
      
    }catch(error){
       
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex justify-between'>

      <div className="flex flex-col  gap-3 my-4 w-1/2 ml-9">
          <div className="flex gap-2 items-center">
              <input required onChange={onChangeHandle} name='firstName' value={formData.firstName} className="border border-gray-500 px-1 py-1" type="text" placeholder='frist-name' />
              <input required onChange={onChangeHandle} name='lastName' value={formData.lastName}className="border border-gray-500 px-1 py-1" type="text" placeholder='last-name'/>
              
          </div>
      
          <div className=" gap-2 items-center ">
              <input required onChange={onChangeHandle} name='email' value={formData.email}className="border border-gray-500 px-1 py-1" type="email" placeholder='Email' />
          </div>
          
          <div className="flex gap-2 items-center ">
          <input required onChange={onChangeHandle} name='street' value={formData.street}className="border border-gray-500 px-1 py-1" type="text" placeholder='Street' />
          </div>
          
          <div className="flex gap-2 items-center ">
              <input required onChange={onChangeHandle} name='city' value={formData.city}className="border border-gray-500 px-1 py-1" type="text" placeholder='city' />
              <input required onChange={onChangeHandle} name='state' value={formData.state}className="border border-gray-500 px-1 py-1" type="text" placeholder='State'/>
          </div>

          <div className="flex gap-2 items-center ">
              <input required onChange={onChangeHandle} name='zipcode' value={formData.zipcode}className="border border-gray-500 px-1 py-1" type="number" placeholder='Zipcode'/>
              <input required onChange={onChangeHandle} name='country' value={formData.country} className="border border-gray-500 px-1 py-1" type="text" placeholder='Country'/>
          </div>
          
          <div className="flex gap-2 items-center ">
            <input required onChange={onChangeHandle} name='phone' value={formData.phone}className="border border-gray-500 px-1 py-1" type="phone" placeholder='Phone'/>
          </div>      
      </div>

      {/*--right--*/}

      <div className='flex w-1/2 justify-center'>
        <div className="flex flex-col gap-4">
          <CartTotal />
          <div className='flex gap-2 items-center'>

             <div onClick={()=>setMethod("paypal")}
             className="flex border gap-2 h-12 w-36 border-gray-500 items-center px-4 py-2 cursor-pointer">
                <p className={`w-2 h-2 rounded-full ${method === 'paypal' ?' bg-green-600':''}`} ></p>
                <img src={paypal} className='w-20' alt='' />
             </div>
             <div onClick={()=>setMethod("visa")}
             className="flex border gap-2 h-12 w-36 border-gray-500 items-center px-4 py-2 cursor-pointer">
                <p className={`w-2 h-2 rounded-full ${method === 'visa' ?' bg-green-600':''}`}></p>
                <img src={visa} className='w-20' alt='' />
             </div>
             <div onClick={()=>setMethod("stripe")}
             className="flex border gap-2 h-12 w-36 border-gray-500 items-center px-4 py-2 cursor-pointer">
                <p className={`w-2 h-2 rounded-full ${method === 'cod' ?' bg-green-600':''}`}></p>
                 <p> Card </p>
             </div>

          </div>
          <div className="flex justify-end my-4 ">
              <button type='submit' className='bg-gray-500 text-white px-4 py-2'> Place Order </button>
          </div>
         
        </div>   
      </div>

    </form>
  )
}

export default PlaceOrder
