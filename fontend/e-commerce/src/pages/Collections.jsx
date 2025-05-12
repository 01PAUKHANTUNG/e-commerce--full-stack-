import React, { useContext, useEffect, useState } from 'react'
import arrow from '../assets/arrow.ico'
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';
import ProductItem from '../components/ProductItem'

const Collections = () => {

  const [filterMenu, setFilterMenu] = useState(false);
  const {products, search, showSearch} = useContext(ShopContext);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relavent');

  const toggleCategory = (e)=>{
    if(category.includes(e.target.value)){
      setCategory(prev=>prev.filter((item)=>
      item !== e.target.value))
    }
    else{
      setCategory(prev=>[...prev,e.target.value])
    }
  }

  const toggleSubCategory = (e)=>{
    if(subCategory.includes(e.target.value)){
      setSubCategory(prev=>prev.filter((item)=>item !== e.target.value))
    }
    else{
      setSubCategory(prev=>[...prev,e.target.value])
    }
  }

  const applyFilter = ()=>{
    let productsCopy = products.slice();

    if(showSearch){
      productsCopy = productsCopy.filter((item)=> item.name.toLowerCase().includes(search.toLowerCase()))
    }


    if(category.length >0 ){
      productsCopy = productsCopy.filter((item)=> category.includes(item.category))
    }

    if(subCategory.length>0){
      productsCopy = productsCopy.filter((item)=> subCategory.includes(item.subCategory))
    }

    setFilterProducts(productsCopy)
  }

 
const sortProduct = ()=>{
  let fpCopy = filterProducts.slice();

  switch(sortType) {
    case "low-high" :
      setFilterProducts (fpCopy.sort((a,b)=>(a.price - b.price )))
      break;

    case "high-low" :
      setFilterProducts (fpCopy.sort((a,b)=>(b.price - a.price)))
      break;

    default:
        applyFilter();
        break;
  }
}

useEffect(()=>(
  setFilterProducts(products)
),[products])

useEffect(()=>(
  applyFilter()
),[category, subCategory, search, showSearch])

useEffect(()=>(
 sortProduct()
 ),[sortType])


  return (
    <div className='flex w-11/12 mx-auto'>

    <div className='flex flex-col'>
       <div className='flex gap-2 mb-5' >
          <h2> Filter </h2>
          <img src={arrow}
           onClick={()=>{setFilterMenu(!filterMenu)}}
           className={`sm:hidden ${filterMenu ? 'rotate-90' : ''}  cursor-pointer`} style={{width:"30px"}} alt='' />
       </div>

       {/*Category Filter */}
       <div className={` ${filterMenu ? '':'hidden'} sm:flex flex-col w-60 border-2 px-4 py-4 mb-3`}>
           <p> Category </p>
          <p className='flex gap-3'>
            <input type='checkbox' value={'Men'} onChange={toggleCategory}/>Men
          </p>
          <p className='flex gap-3'>
            <input type='checkbox' value={'Women'} onChange={toggleCategory} />Women
          </p>
       </div>

         {/*SubCategory Filter */}
         <div className={` ${filterMenu ? '':'hidden'} sm:flex flex-col w-60 border-2 px-4 py-4 `}>
          <p> Type </p>
          <p className='flex gap-3'>
            <input type='checkbox' value={'Puan'} onChange={toggleSubCategory}/> Puan
          </p>
          <p className='flex gap-3'>
            <input type='checkbox' value={'Lukhu'} onChange={toggleSubCategory}/> Lukhu
          </p>
          <p className='flex gap-3'>
            <input type='checkbox' value={'Boot'}  onChange={toggleSubCategory}/> Boot
          </p>
       </div>
      </div>

      <div className="flex flex-col w-full px-4">

       <div className="flex justify-between my-4 ">
         <div className="text-3xl">
           <Title text1={'All'} text2={"Collections"}/>

        </div>       
         <select onChange={(e)=>{setSortType(e.target.value)}} className='border-2 border-black py-2 rounded '>
           <option value='relavent' >sort by: relavent </option>
           <option value='low-high' >sort by: low to hight</option>
           <option value='high-low' >sort by: hight to low </option>
         </select>
       </div>
       <div className='grid w-5/6 mx-auto sm:grid-cols-3  sm:gap-3 md:grid-cols-4 lg:grid-cols-5 justify-center items-center mt-5'>

       {  
          filterProducts.map((item, key)=>(
               <ProductItem
               key = {key}
               name = {item.name}
               image = {item.image}
               id = {item._id}
               price = {item.price}/>              
          ))
       }     
         </div>
       </div>
    </div>
  )
}

export default Collections
