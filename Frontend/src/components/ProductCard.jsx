import React from 'react'
import { Link } from "react-router-dom";
const ProductCart = ({ product }) => {
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
  return (
    <Link to={`/products/${product.id}`}>
        <div className='bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform p-4 cursor-pointer'>
          <img src={`${BASEURL}${product.image}`} alt={product.name} className='w-full h-56 object-cover rounded-lg mb-4'/>
          <h2 className='text-xl font-semibold text-gray-800 truncate mb-2'>{product.name}</h2>
          <p className='text-gray-600 text-sm mb-3'>{product.description}</p>
          <h4 className='text-lg font-bold text-green-600'>₹{product.price}</h4>
       </div>
    </Link>
  )
}

export default ProductCart
