import React from 'react'
import { useCart } from '../Context/CardContex'
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, updateCartItemQuantity, total } = useCart();
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;

  
  return (
    <div className='pt-20 min-h-screen bg-gray-100 p-8'> 
        <h1 className='text-3xl font-bold mb-6 text-center'>Your Cart</h1>
        {cartItems.length === 0 ? (
            <p className='text-gray-600 text-center'>Your cart is empty.</p>
        ) : (
            <div>
                {/* Cart items will be displayed here */}
                {cartItems.map((item) => (
                    <div key={item.id} className='bg-white rounded-lg shadow-md p-4 mb-4 flex items-center justify-between'>
                        <div className='flex items-center space-x-4'>
                            {item.product_image && (<img src={`${BASEURL}${item.product_image}`} alt={item.product_name} className='w-20 h-20 object-cover rounded' />)}
                        </div>
                        <div>
                            <h2 className='text-xl font-semibold text-gray-800'>{item.product_name}</h2>
                            <p className='text-gray-600'>Price: ₹{item.product_price}</p>
                            <p className='text-gray-600'>Quantity: {item.quantity}</p>
                        </div>
                        <div className='flex items-center space-x-2'>
                            <button className='bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition duration-300' onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}>  - </button>
                            <button className='bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition duration-300' onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}>  + </button>

                            <button className='bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition duration-300' onClick={() => removeFromCart(item.id)}>    Remove</button>
                            
                            <div className='ml-4'>
                                <h2 className='text-2xl font-bold text-gray-800'>Total: ₹{item.product_price * item.quantity}</h2>
                            </div>
                        </div>
                    </div>
                ))}
                <h2 className='text-2xl font-bold text-gray-800 text-right'>Total: ₹{total}</h2>
                <div className='text-right mt-4'>
                    <Link to="/checkout" className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-300'>Proceed to Checkout</Link>
                </div>
            </div>
        )}

    </div>
  )
}

export default CartPage