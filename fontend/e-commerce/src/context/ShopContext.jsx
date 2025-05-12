import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import axios from 'axios'

export const ShopContext = createContext();

export const ShopProvider = (props)=>{

    const currency = "$";
    const delivery = 10;
    const [search, setSearch] = useState('')
    const [showSearch , setShowSearch] = useState(true);
    const [cartItems, setCartItems]  = useState({});
    const navigate = useNavigate();
    
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [products, setProducts] = useState([]);

    const [token, setToken] = useState('')


  const addToCart = async (id,size)=>{
  let cartData = structuredClone(cartItems);

    if(!size){
     toast.error("Select Product Size");
     return;
    }

    if(cartData[id]){
      if(cartData[id][size]){
         cartData[id][size] += 1 ;
        
      }else{
        cartData[id][size] = 1;
        
      }

    }else{
      cartData[id] ={};
      cartData[id][size] = 1;
      
    }
    setCartItems(cartData);

    if(token){
      try {
        await axios.post(backendUrl + '/api/cart/add', {id, size}, {headers:{token}})
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }
 
  }

 const getCartAcount = ()=>{
  let cartTotal = 0;

  for(const items in cartItems){
    for(const item in cartItems[items]){
      if(cartItems[items][item]>0){
        cartTotal += cartItems[items][item]
      }
    }
  }
  return cartTotal;
 }



  const updateQuantity = async (id, size, quantity)=>{
    const update = structuredClone(cartItems);
    update[id][size] = quantity;
    setCartItems(update);
   
    if(token){
      try {
        await axios.post(backendUrl + '/api/cart/update', {id, size, quantity},{headers:{token}})
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }
 }

 const getUserCart = async (token) =>{
  try {
    const response = await axios.post(backendUrl + '/api/cart/get',{},{headers:{token}})
    if(response.data.success){
      setCartItems(response.data.cartData)
    }
  } catch (error) {
    console.log(error)
    toast.error(error.message)
  }
 }
 

 const getCartAmount = ()=>{
  let total = 0;
  for(const items in cartItems){
    
      const itemInfo = products.find((product)=>product._id ===  items);

      for(const item in cartItems[items]){
        
           if(cartItems[items][item]>0){
            total += itemInfo.price * cartItems[items][item]
           }  
   
    }   
  } return total;
 }


 const getProductsData = async()=>{
  try {
    const response = await axios.get(backendUrl + '/api/product/list')

    if(response.data.success){
       setProducts(response.data.products)
      }
    else{
       toast.error(response.data.message)
    }

  } catch (error) {
    console.log(error)
    toast.error(error.message)
  }
}

useEffect(()=>{
 getProductsData()
},[])

useEffect(()=>{
  if(!token && localStorage.getItem('token')){
    setToken(localStorage.getItem('token'))
    getUserCart(localStorage.getItem('token'))
   
  }
},[])


    const value = {products, currency, delivery, search, setSearch, showSearch,setShowSearch,
      addToCart, getCartAcount, cartItems, setCartItems, updateQuantity,
      getCartAmount, navigate, backendUrl, token, setToken}
    return(
        <ShopContext.Provider value={value} >
          {props.children}
        </ShopContext.Provider>
    )
}

export default ShopProvider;