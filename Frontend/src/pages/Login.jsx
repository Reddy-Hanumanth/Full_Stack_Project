import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveToken } from '../utils/auth'

const login = () => {
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const [form, setForm] = useState({
        username: '',
        password: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        try {
            const response = await fetch(`${BASEURL}/api/token/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await response.json();
           
            if(response.ok){
                saveToken(data);
                setMessage('Login successful! Redirecting...');
                setTimeout(() => {
                    navigate('/');
                }, 800);
            }else{
                if(data.detail){
                    setMessage(data.detail);
                }else if(typeof data === 'string'){
                    setMessage(data);
                }else{
                    setMessage('Login failed. Please check your credentials and try again.');
                }
            }
        } catch (error) {
            setMessage("An error occurred while logging in.");
        }
    }


  return (
    <div className='min-h-screen flex items-center justify-center p-6'>
        <div className='max-w-md w-full bg-white p-6 rounded shadow'>
            <h2 className='text-2xl font-bold mb-4'>Login</h2>
            <form onSubmit={handleSubmit} className='space-y-3'>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        placeholder='username'
                        required
                        className='w-full p-2 border rounded'
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder='Password'
                        required
                        className='w-full p-2 border rounded'
                    />
                </div>
                <button type="submit" className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600'>
                    Login
                </button>
            </form>

            {message && <p className='mt-4 text-red-500'>{message}</p>}
            <div className='mt-4 text-sm'>
                Don't have an account? <a href="/signup" className='text-blue-500 hover:underline'>Sign Up</a>
            </div>
        </div>
    </div>
  )
}

export default login