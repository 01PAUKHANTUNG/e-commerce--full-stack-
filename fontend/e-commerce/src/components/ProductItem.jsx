import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ShopContext } from '../context/ShopContext'

const ProductItem = (props) => {
  const {currency} = useContext(ShopContext);

  return (
    <div className=' justify-center mx-auto'>
      <Link to={`/product/${props.id}/`}>
          <img src={props.image} alt='' />
      </Link>
       
        <p>{props.name}</p>
        <p>{currency}{props.price}</p>
    </div>
  )
}

export default ProductItem
