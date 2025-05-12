import express from 'express'
import adminAuth from '../middleware/adminAuth.js'
import { allOrders,placeOrder,placeOrderStripe, placeOrderRazorpay, userOrders, updateStatus } from '../controller/orderController.js'
import authUser from '../middleware/auth.js'


const orderRouter = express.Router()

//Admin Feature
orderRouter.post('/list', adminAuth, allOrders)
orderRouter.post('/status', adminAuth, updateStatus)

//paymet Features
orderRouter.post('/place', authUser, placeOrder)
orderRouter.post('/stripe', authUser, placeOrderStripe)
orderRouter.post('/razorpay', authUser, placeOrderRazorpay)

//User Features

orderRouter.post('/userorders', authUser, userOrders)

export default orderRouter