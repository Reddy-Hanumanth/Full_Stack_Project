import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCart } from '../Context/CardContex'

const ProductDetails = () => {
    const { addcart } = useCart();
    const {id} = useParams()
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    useEffect(()=>{
        fetch(`${BASEURL}/api/products/${id}/`)
        .then((response) => {
            if (!response.ok) {
                return Promise.reject("Failed to fetch product details");
            }
            return response.json();
        })
        .then((data) => {
            setProduct(data);
            setLoading(false);
        })
        .catch((error) => {
            setError(error.message)
            setLoading(false)
        })
    },[id, BASEURL]);

    if(loading){
        return <div className='text-center text-gray-600'>Loading product details...</div>
    }
    if(error){
        return <div className='text-center text-red-500'>Error: {error}</div>
    }   
    if(!product){
        return <div className='text-center text-red-500'>No Product Found</div>
    }


    const handleAddToCart = () => {
        if(!localStorage.getItem('access_token')){
            window.location.href = '/login';
            return;
        }
        addcart(product);
    }
  return (
    <div className='min-h-screen bg-gray-100 flex justify-center items-center py-10'>
        <div className='bg-white shadow-lg rounded-2xl p-8 max-w-3xl w-full'>
            <div className='flex flex-col md:flex-row gap-8'>
                <img src={`${product.image}`} alt={product.name} className='w-full md:w-1/2 h-auto object-cover rounded-lg'/>
                <div className='flex-1'>
                    <h1 className='text-3xl font-bold text-gray-800 mb-2'>
                        {product.name}
                    </h1>
                    <p className='text-gray-700 leading-relaxed'>{product.description}</p>
                    <p className='text-xl text-gray-600 font-semibold mb-4'>{product.price}</p>


                    <button className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer' onClick={handleAddToCart}>
                        Add to Cart 🛒
                    </button>

                    {/* HOME PAGE BUTTON */}
                    <div className='mt-4'>
                        <a href="/" className='text-blue-600 hover:underline'>&larr; Back to Home</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProductDetails







