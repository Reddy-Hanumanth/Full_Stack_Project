import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CardContex";
import { authFetch } from "../utils/auth";

const CheckOut = () => {
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    payment_method: "COD",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
        const response = await authFetch(`${BASEURL}/api/order/create/`, {
            method : "post",
            // headers : {
            //     "content-type" : "application/json"    //Authfetch already sets this header, so we can omit it here
            // },
            body : JSON.stringify(form)
        });
        const data = await response.json();

        if(response.ok){
            setMessage('Order placed successfully!');
            await authFetch(`${BASEURL}/api/cart/`);
            clearCart();
            setTimeout(() => {
                navigate('/');
            }, 2000);
        }else{
            setMessage(data.error || 'Failed to place order. Please try again.');
        }
        
    } catch (error) {
      setMessage('Error placing order. Please try again.');
    } 
  }

  return (
    <div className="min-h-screen flex items-center justify-center items-center p-y">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full boder rounded-lg p-2"
          />
          <textarea
            name="address"
            placeholder="Full Address"
            value={form.address}
            onChange={handleChange}
            required
            className="w-full boder rounded-lg p-2"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full boder rounded-lg p-2"
          />
          <select
            name="payment_method"
            value={form.payment_method}
            onChange={handleChange}
            required
            className="w-full boder rounded-lg p-2"
          >
            <option value="COD">Cash on Delivery</option>
            <option value="Credit Card">Credit Card</option>
            <option value="UPI">UPI</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
          {message && (<p className="text-center mt-4 text-green-500">{message}</p>)}
        </form>
      </div>
    </div>
  );
};

export default CheckOut;
