import React, { useEffect, useState } from 'react'
import upload from '../assets/upload.png'
import axios from 'axios';
import { backendUrl } from '../App';
import { toast } from 'react-toastify';


const Add = ({token}) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Boot");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);


  const onSubmitHandler = async(e)=>{
    e.preventDefault();
    try {
     const formData = new FormData();
     formData.append('name',name)
     formData.append('description',description)
     formData.append('price',price)
     formData.append('category',category)
     formData.append('subCategory',subCategory)
     formData.append('sizes',JSON.stringify(sizes))
     formData.append('bestseller',bestseller)

    image1 && formData.append('image1', image1)
    image2 &&  formData.append('image2', image2)
    image3 &&  formData.append('image3', image3)
    image4 && formData.append('image4', image4)

    const response = await axios.post(backendUrl + '/api/product/add', formData, {headers:{token}})
    
    if(response.data.success){
        toast.success(response.data.message)
        setName('')
        setDescription('')
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setPrice('')
    }
     else{
      toast.error(response.data.message)
         }

    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  return (
   
    <form onSubmit={onSubmitHandler} className='flex flex-col w-full items-start gap-3' >
      <div>
        <p className='mb-2'> Upload Image </p>  
     
           <div className='flex gap-2'>
               <label htmlFor='image1' >
                  <img className="border-2 p-3" src={!image1 ?upload : URL.createObjectURL(image1) } alt='' />
                  <input onChange={(e)=>setImage1(e.target.files[0])} type='file' id='image1'  hidden/>
                </label>
                <label htmlFor='image2' >
                  <img className="border-2 p-3" src={image2 ? URL.createObjectURL(image2) : upload} alt='' />
                  <input onChange={(e)=>setImage2(e.target.files[0])} type='file' id='image2'  hidden/>
                </label>
                <label htmlFor='image3' >
                  <img className="border-2 p-3" src={image3 ? URL.createObjectURL(image3) : upload} alt='' />
                  <input onChange={(e)=>setImage3(e.target.files[0])} type='file' id='image3'  hidden/>
                </label>
                <label htmlFor='image4' >
                  <img className="border-2 p-3" src={image4 ? URL.createObjectURL(image4) : upload} alt='' />
                  <input onChange={(e)=>setImage4(e.target.files[0])} type='file' id='image4'  hidden/>
                </label>
            </div>
        </div>

        <div>
            <p className='mb-2'>Product name</p>
            <input onChange={(e)=>{setName(e.target.value)}} value={name} className="px-2 py-1 max-w-[500px] w-full " type='text' placeholder='Type here' required />
        </div>
        <div>
            <p className='mb-2'>Product Description</p>
            <textarea onChange={(e)=>{setDescription(e.target.value)}} value={description} className="px-2 py-1 max-w-[500px] w-full" type='text' placeholder='Type here' required />
        </div>

        <div className="flex gap-5">
           <div>
             <p className='mb-2'> Product category</p>
             <select onChange={(e)=>{setCategory(e.target.value)}}  className='w-full px-3 py-2'>
                <option value="Men"> Men</option>
                <option value="Women"> Women</option>
                <option value="Kids"> Kids</option>
             </select>
           </div>
           <div>
             <p className='mb-2'> Product Subcategory</p>
             <select onChange={(e)=>{setSubCategory(e.target.value)}} className='w-full px-3 py-2'>
                <option value="Boot"> Boot</option>
                <option value="Lukhu"> Lukhu</option>
                <option value="Puan"> Puan </option>
             </select>
           </div>
           <div>
             <p className='mb-2'> Product Price</p>
             <input onChange={(e)=>{setPrice(e.target.value)}} value={price} className="px-3 py-2 text-center" type='Number' placeholder="25" />
           </div>
        </div>

        <div className="flex gap-3">
           <div onClick={()=>{setSizes(prev=>(prev.includes("S") ?prev.filter(item=> item !== "S"): [...prev, "S"]))}}>
              <p className={`${sizes.includes("S")? 'bg-green-300' : 'bg-slate-200'} py-1 px-3 cursor-pointer`}>S</p>
           </div>
           <div onClick={()=>{setSizes(prev=>(prev.includes("M") ?prev.filter(item=> item !== "M"): [...prev, "M"]))}}>
              <p className={`${sizes.includes("M")? 'bg-green-300' : 'bg-slate-200'} py-1 px-3 cursor-pointer`}>M</p>
           </div>
           <div onClick={()=>{setSizes(prev=>(prev.includes("XL") ?prev.filter(item=> item !== "XL"): [...prev, "XL"]))}}>
              <p className={`${sizes.includes("XL")? 'bg-green-300' : 'bg-slate-200'} py-1 px-3 cursor-pointer`}>XL</p>
           </div>
           <div onClick={()=>{setSizes(prev=>(prev.includes("XXL") ?prev.filter(item=> item !== "XXL"): [...prev, "XXL"]))}}>
              <p className={`${sizes.includes("XXL")? 'bg-green-300' : 'bg-slate-200'} py-1 px-3 cursor-pointer`}>XXL</p>
           </div>
        </div>

        <div className='mt-4 items-center flex gap-3'>
          <input onChange={()=>{setBestseller(prev => !prev)}} id="bestseller" type='checkbox' />
          <label htmlFor='bestseller'> Add to best seller </label>
        </div>

        <div>
           <button className="bg-black text-white  py-2 w-28 mt-4 cursor-pointer" type='submit'> ADD </button>
        </div>


    </form>
  
    
  )
}

export default Add
