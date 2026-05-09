import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const [form, setForm] = useState({
        username: '',
        password: '',
        password2: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        try{
            const response = await fetch(`${BASEURL}/api/register/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await response.json();
            if(response.ok){
                setMessage('Registration successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }
                , 1000);
            }else{
                setMessage(data.username || data.password || JSON.stringify(data) || 'Registration failed. Please check your input and try again.');
            }
        }catch(error){
            setMessage('An error occurred. Please try again.');
        }
    }


  return (
    <div className='min-h-screen flex items-center justify-center p-6'>
        <div className='max-w-md w-full bg-white p-6 rounded shadow'>
            <h2 className='text-2xl font-bold mb-4'>Sign Up</h2>
            <form onSubmit={handleSubmit} className='space-y-3'>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    className='p-2 pl-5 border rounded-xl flex justify-center items-center w-full '
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className='p-2 pl-5 border rounded-xl flex justify-center items-center w-full'
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className='p-2 pl-5 border rounded-xl flex justify-center items-center w-full'
                />
                <input
                    type="password"
                    name="password2"
                    placeholder="Confirm Password"
                    value={form.confirm_password}
                    onChange={handleChange}
                    className='p-2 pl-5 border rounded-xl flex justify-center items-center w-full'
                />
                <button type="submit" className='bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600'>
                    Sign Up
                </button>
            </form>
            {message && <p className='mt-4 text-center text-red-500'>{message}</p>}
        </div>
    </div>
  )
}

export default Signup