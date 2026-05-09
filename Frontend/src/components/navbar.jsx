import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { useCart } from '../Context/CardContex'
import { cleartokens, getAccessToken } from '../utils/auth'

const Navbar = () => {
    const {cartItems} = useCart();
    const navigate = useNavigate();

    const isLoggedIn = !!getAccessToken();

    const handleLogout = () => {
        cleartokens();
        navigate('/login');
    }

    const cartCount = cartItems.reduce((total, Item) => total + Item.quantity, 0);

  return (
    <nav className='bg-white shadow-md px-6 py-4 flex justify-between items-center fixed w-full top-0 z-50'>
        <Link to="/" className='text-2xl font-bold text-gray-800'>MyStore</Link>
        <div className='flex items-center space-x-4'>
            <Link to="/" className='text-gray-600 hover:text-gray-800'>Home</Link>

           <div className='flex items-center gap-6'>
                {!isLoggedIn ? (
                    <>
                        <Link to="/login" className='text-gray-600 hover:text-gray-800'>Login</Link>
                        <Link to="/signup" className='text-gray-600 hover:text-gray-800'>Sign Up</Link>
                    </>
                ) : (
                    <button onClick={handleLogout} className='text-gray-600 hover:text-gray-800 font-medium'>
                        Logout
                    </button>
                )}
           </div>

            <Link to="/cart" className='relative text-gray-600 hover:text-gray-800 font-medium'>
                Cart
                {cartCount > 0 && (
                    <span className='absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center'>
                        {cartCount}
                    </span>
                )}
            </Link>
        </div>
    </nav>
  )
}

export default Navbar