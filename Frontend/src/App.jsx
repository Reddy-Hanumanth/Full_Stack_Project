import React from 'react'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import Navbar  from './components/navbar';
import CartPage from './pages/CartPage';
import CheckOut from './pages/CheckOut';
import PrivateRouter from './components/PrivateRouter';
import Signup from './pages/Signup';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        {/* <Route path="/checkout" element={<CheckOut />} /> */}
        <Route element={<PrivateRouter />}>
          <Route path="/checkout" element={<CheckOut />} />
        </Route>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  )
}

export default App