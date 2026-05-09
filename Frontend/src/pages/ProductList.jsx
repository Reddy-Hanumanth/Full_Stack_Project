import React from 'react'
import { useEffect, useState } from 'react'

import ProductCart from '../components/ProductCard'

const ProductList = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    useEffect(()=>{
        fetch(`${BASEURL}/api/products/`)
        .then((response) => {
            if (!response.ok) {
                return Promise.reject("Failed to fetch products");
            }
            return response.json();
        })
        .then((data) => {
            setProducts(data);
            setLoading(false);
        })
        .catch((error) => {
            setError(error.message)
            setLoading(false);
        })
    },[]);

    if(loading){
        return <div className='min-h-screen flex items-center justify-center text-gray-600'>Loading products...</div>
    }
    if(error){
        return <div className='min-h-screen flex items-center justify-center text-red-500'>Error: {error}</div>
    }
  return (
    <div className='min-h-screen bg-gray-100 '>
        <h1 className='text-3xl font-bold text-center pt-20'>Product List</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6'>
            {products.length > 0 ? products.map((product) => (
                <ProductCart key={product.id} product={product} />
            )) : (
                <div className='text-center text-gray-600 col-span-full'>No products available.</div>
            )}
        </div>
    </div>
  )
}

export default ProductList