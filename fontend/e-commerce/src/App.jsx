import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Collections from './pages/Collections'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import PlaceOrder from './pages/PlaceOrder'
import Product from './pages/Product'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  return (
    <div> 
    <Navbar />
    <SearchBar />
    <ToastContainer />
    <Routes> 
       <Route path='/' element={<Home />} />
       <Route path='/collections' element={<Collections />} />
       <Route path='/about' element={<About />} />
       <Route path='/contact' element={<Contact />} />
       <Route path='/login' element={<Login />} />
       <Route path='/cart' element={<Cart />} />
       <Route path='/orders' element={<Orders />} />
       <Route path='/place-order' element={<PlaceOrder />} />
       <Route path='/product/:productId' element={<Product />} />

    </Routes> 
    <Footer />
    </div>
  )
}

export default App
