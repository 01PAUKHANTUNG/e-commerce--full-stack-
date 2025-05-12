import React, { useState } from 'react'
import { backendUrl } from '../App';
import axios from 'axios'
import {toast}  from 'react-toastify';



const Login = ({setToken}) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmitHandler = async(e) => {
        try {
            e.preventDefault();
           const response = await axios.post(backendUrl + '/api/user/admin',{email, password})
          if(response.data.success){
           setToken(response.data.token)
          }else{
            toast.error(response.data.message)
          }

        } catch (error) {
            console.log(error)
            toast.error(response.data.message)
        }
    }
  return (
    <div className='flex min-h-screen items-center justify-center w-full'>
        <div className="bg-white rounded-md px-8 py-6 max-w-md shadow-md">

            <h2 className='font-medium text-2xl mb-4'> Admin Panel </h2>
            
            <form onSubmit={onSubmitHandler}> 
            <div className="mb-3 max-w-72">
                <p className='text-sm font-medium mb-2 text-white-700'>Email Address</p>
                <input onChange={(e)=>setEmail(e.target.value)} className='outline-none py-2 px-2 border w-full border-gray-600' type='text' placeholder='Email' required/>
            </div>
            
            <div className="mb-3 max-w-72">
                <p className='text-sm font-medium mb-2 text-white-700'> Pasword</p>
                <input onChange={(e)=>setPassword(e.target.value)} className='outline-none py-2 px-2 border w-full border-gray-600' type='password' placeholder='Password' required/>
            </div>

            <button className='w-full bg-black text-white py-2 px-4 rounded-2'> Login </button>
            </form>
        </div>   
    </div>
  )
}

export default Login
