import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { cartCount } = useCart();

    return (
        <nav className="navbar">
            <div className="nav-brand">E-Shop</div>
            <div className="nav-links">
                <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Products</NavLink>
                <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
                <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : ''}>
                    Cart <span className="cart-badge">{cartCount}</span>
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
