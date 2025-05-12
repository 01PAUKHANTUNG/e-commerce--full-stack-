//placing orders using COD Method 

import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from 'stripe'


//global variable
const currency = 'inr'
const deliveryCharge = 10

const placeOrder = async (req, res) =>{
 try {
    const {userId, items, amount, address} = req.body;

   

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod :'COD',
      payment : false,
      date : Date.now()
    }

    const newOrder = new orderModel(orderData)

    await newOrder.save();

    await userModel.findByIdAndUpdate(userId,{cartData:{}})
     
    res.json({success:true, message:"Order Place"})

 } catch (error) {
     console.log(error)
    res.json({success: false, message: error.message})
    
 }
}

//gateway initialize

const stripe = new Stripe(process.env.STRIPE_SECREATE_KEY)

//placing orders using stripe Method

const placeOrderStripe = async (req, res) =>{
  try {
    const {userId, items, amount, address} = req.body
    const {origin} = req.headers

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod:"Stripe",
      payment :false,
      date : Date.now()
    }

    const newOrder = new orderModel(orderData)
    await newOrder.save();
    
    const line_items = items.map((item)=>({
      price_data : {
            currency : currency,
            product_data : {
                    name : item.name
                           },
            unit_amount : item.price * 1000
      },
      quantity : item.quantity
    }))

    line_items.push({
      price_data : {
        currency : currency,
        product_data :{
          name : "Delivery Charge"
        },
        unit_amount : deliveryCharge * 1000
      }, 
      quantity : 1
    })

    const session = await stripe.checkout.sessions.create({
      success_url : `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url : `${origin}/verify?success=false&orderId=${newOrder._id}`,

      line_items,
      mode : 'payment'
    })

    res.json({success:true, session_url : session.url})
  } catch (error) {
    console.log(error)
    res.json({success:false, message : error.message})
  }
}

//placing ordders using Razorpay Mehthod
const placeOrderRazorpay = async (req, res) =>{
    
}

//All orde for Admin Panel
const allOrders = async (req, res) =>{
    try {
      const orders = await orderModel.find({})
      res.json({success:true, orders})
    } catch (error) {
      console.log(error)
      res.json({success:false, message:error.message})
    }
}

//User Order Dat for frontend
const userOrders = async (req, res) =>{
    try {
      const {userId} = req.body
      const orders = await orderModel.find({userId})
      res.json({success:true, orders})

    } catch (error) {
      console.log(error)
      res.json({success:false, message:error.message})
    }
}

//update order status from Admin panel
const updateStatus = async (req, res) =>{
    try {
      const {orderId, status} = req.body
        await orderModel.findByIdAndUpdate(orderId, {status})

        res.json({success:true, message : "Status Updated"})
      }
     catch (error) {
      console.log(error)
      res.json({success:false, message:error.message})
    }
}

export {placeOrder,placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus }
