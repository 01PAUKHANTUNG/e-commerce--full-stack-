import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';
import { useFetcher } from 'react-router-dom';



const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {navigate, backendUrl, token, setToken} = useContext(ShopContext);

  const submitHandle = async (event)=>{
    event.preventDefault();
    try {

      if(currentState === 'Sign Up'){
        const response = await axios.post(backendUrl + '/api/user/register', {name, email, password})
        
        if(response.data.success){
         
        setToken(response.data.token)
        localStorage.setItem("token",response.data.token)
        
           } else{
            
               toast.error(response.data.message)
           }
         } else {
          const response = await axios.post(backendUrl + '/api/user/login', {email, password})
          console.log(response.config.data)
          console.log(response.data)

          if(response.data.success){
            
             setToken(response.data.token)
             localStorage.setItem('token', response.data.token)
          }else{
             toast.error(response.data.message)
          }
         }    

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(token){
       navigate('/')
    }
  },[token])

  return (
    <div className='w-96 m-auto my-10'>
      <form onSubmit={submitHandle} className='flex flex-col gap-3 '>
        <div className="flex mx-auto">
           <p className='prata-regular text-3xl mb-6 '>{currentState}</p>
        </div>
        
        <div className="flex flex-col gap-2">
          {currentState === 'Login' ? '' : <input onChange={(e)=>{setName(e.target.value)}} value={name} type='text'className='border border-gray-500   py-2 px-1' placeholder='Name' required/>}
          
          <input onChange={(e)=>{setEmail(e.target.value)}} value={email} type='email' className='border border-gray-500  py-2 px-1' placeholder='Email' required/>
          <input onChange={(e)=>{setPassword(e.target.value)}} value={password} type='password' className='border border-gray-500  py-2 px-1' placeholder='Password' required/>
        </div>

         <div className="mx-auto">
           <button className='bg-gray-500 px-6 py-2 font-medium text-white rounded'>{currentState === 'Login' ? "Sign in" : "Sign Up"}</button>
         </div>
         <div className="flex justify-between">
          <p> Forgot password?</p>
          {
            currentState === 'Login' ? 
            <p onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer'>Create Account </p>: 
            <p onClick={()=>setCurrentState('Login')} className='cursor-pointer'> Login </p>
          }
         </div>
       
      </form>
    </div>
  )
}

export default Login
