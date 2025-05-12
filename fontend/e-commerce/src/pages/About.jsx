import React from 'react'
import Title from '../components/Title'
import girl from '../assets/gril.png'

const About = () => {
  return (
    <div>
      <div className="flex justify-center text-3xl items-center my-5">
        <Title text1={'About'} text2={'Us'}/>
      </div>
       
       <div className="flex justify-center items-center ">
        <div >
           <img src={girl} />
         </div>  
         <div className="flex flex-col text-gray-500 gap-5">
            <p>
                Suakta tak in na deih bang hih mun ah kizong thei hi.
            </p>
            <p>
               Puansa te Germany gam pan le Japan gampa kila ngai a hih man in paunsa tung ah pau 
               ban na ding omlo cih pen hong ciam ngam ung! Lungmuang tak in na deih bangbang tel in.
            </p>
         </div>
        
       </div>
      

       <div className="flex flex-col gap-4 justify-center my-9 w-5/6 m-auto ">
        <div className='flex justify-center mb-5 '>
           <Title text1={"Why"} text2={"Choose"}/>
        </div>
         
          <div className="flex ">

             <div className="border border-gray-500 py-4 px-4">
               <p> Puansa te Germany gam pan le Japan gampa kila ngai a hih man in paunsa tung ah pau 
               ban na ding omlo cih pen hong ciam ngam ung! Lungmuang tak in na deih bangbang tel in.</p>
             </div>
             <div className="border border-gray-500 py-4 px-4">
               <p> Puansa te Germany gam pan le Japan gampa kila ngai a hih man in paunsa tung ah pau 
               ban na ding omlo cih pen hong ciam ngam ung! Lungmuang tak in na deih bangbang tel in.</p>
             </div>
             <div className="border border-gray-500 py-4 px-4">
               <p> Puansa te Germany gam pan le Japan gampa kila ngai a hih man in paunsa tung ah pau 
               ban na ding omlo cih pen hong ciam ngam ung! Lungmuang tak in na deih bangbang tel in.</p>
             </div>

          </div>
       </div>
    </div>
  )
}

export default About
