import React, { use } from 'react'
import { createContext, useContext, useState, useEffect } from 'react'
const CardContex = createContext();
import { authFetch, getAccessToken } from '../utils/auth';


export const CardProvider = ({children}) => {
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);


    //Fetch cart items from the backend when the component mounts
    const fetchcart = async () => {
        try{
            const response = await authFetch(`${BASEURL}/api/cart/`);
            if(!response.ok){
                throw new Error('Failed to fetch cart items');
            }
            const data = await response.json();
            setCartItems(data.items || []);
            setTotal(data.total || 0);
        }
        catch(error){
            console.error('Error fetching cart items:', error);
        }
    }

    useEffect(() => {
        fetchcart();
    }, []);




    const addcart = async (product) => {
        try {            
            await authFetch(`${BASEURL}/api/cart/add/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ product_id: product.id })
            });
            fetchcart(); 

        } catch (error) {
            console.error('Error adding item to cart:', error);
        }
    };

    // Function to remove an item from the cart
    // const removeFromCart = (Id) => {
    //     setCartItems(cartItems.filter((item) => item.id !== Id));
    // }

    const removeFromCart = async (itemID) => {
        try {
            await authFetch(`${BASEURL}/api/cart/remove/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({item_id: itemID})
            });
            fetchcart(); // Refresh cart items after removing
        } catch (error) {
            console.error('Error removing item from cart:', error);
        }
    };

    

    //Update the quantity of an item in the cart
    // const updateCartItemQuantity = (Id, quantity) => {
    //     if (quantity <= 0) {
    //         removeFromCart(Id);
    //         return;
    //     }
    //     setCartItems(
    //         cartItems.map((item) =>
    //             item.id === Id ? { ...item, quentity: quantity } : item
    //         )
    //     );
    // }

    const updateCartItemQuantity = async (itemID, quantity) => {
        if (quantity < 1) {
            removeFromCart(itemID);
            return;
        }
        try {
            await authFetch(`${BASEURL}/api/cart/update/`, {    
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({item_id: itemID, quantity})
            });
            fetchcart(); // Refresh cart items after updating quantity
        } catch (error) {
            console.error('Error updating cart item quantity:', error);
        }
    };


    const clearCart =  () => {
        setCartItems([]);
        setTotal(0);
    }

    
    return (
        <CardContex.Provider value={{ cartItems, total, addcart, removeFromCart, updateCartItemQuantity, clearCart }}>
            {children}
        </CardContex.Provider>
    )
    
   
    
} 

export const useCart = () => useContext(CardContex);