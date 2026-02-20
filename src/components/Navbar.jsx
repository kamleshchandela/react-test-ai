import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { cartCount } = useCart();
    const { isDark, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <nav className="navbar glass">
            <div className="nav-container">
                <Link to="/" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
                    Shop<span>Zen</span>
                </Link>

                <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMenuOpen(false)}>Products</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMenuOpen(false)}>About</NavLink>
                    <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link cart-link'} onClick={() => setIsMenuOpen(false)}>
                        <div className="cart-icon-wrapper">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="cart-icon">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                            </svg>
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </div>
                        <span className="cart-text">Cart</span>
                    </NavLink>
                </div>

                <div className="nav-actions">
                    <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
                        {isDark ? '☀️' : '🌙'}
                    </button>
                    <button className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .navbar {
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                    height: var(--navbar-height);
                    display: flex;
                    align-items: center;
                    width: 100%;
                }
                .nav-container {
                    max-width: var(--container-max-width);
                    margin: 0 auto;
                    width: 100%;
                    padding: 0 1.5rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .nav-logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    font-family: 'Poppins', sans-serif;
                    color: var(--text-primary);
                }
                .nav-logo span {
                    color: var(--primary);
                }
                .nav-links {
                    display: flex;
                    gap: 2rem;
                    align-items: center;
                }
                .nav-link {
                    font-weight: 500;
                    color: var(--text-secondary);
                    transition: var(--transition);
                    position: relative;
                }
                .nav-link:hover, .nav-link.active {
                    color: var(--primary);
                }
                .nav-link.active::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    background-color: var(--primary);
                }
                .cart-link {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .cart-icon-wrapper {
                    position: relative;
                }
                .cart-icon {
                    width: 24px;
                    height: 24px;
                }
                .cart-badge {
                    position: absolute;
                    top: -6px;
                    right: -8px;
                    background-color: var(--danger);
                    color: white;
                    font-size: 0.7rem;
                    font-weight: 700;
                    height: 18px;
                    width: 18px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 2px solid var(--card-bg);
                }
                .nav-actions {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                .theme-toggle {
                    background: none;
                    font-size: 1.25rem;
                    padding: 0.5rem;
                    border-radius: 50%;
                }
                .theme-toggle:hover {
                    background: var(--bg-color);
                    opacity: 0.8;
                }
                .hamburger {
                    display: none;
                    flex-direction: column;
                    gap: 5px;
                    background: none;
                    z-index: 1001;
                }
                .hamburger span {
                    display: block;
                    width: 24px;
                    height: 2px;
                    background-color: var(--text-primary);
                    transition: var(--transition);
                }
                .hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
                .hamburger.active span:nth-child(2) { opacity: 0; }
                .hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

                @media (max-width: 767px) {
                    .hamburger { display: flex; }
                    .nav-links {
                        position: absolute;
                        top: var(--navbar-height);
                        left: 0;
                        width: 100%;
                        flex-direction: column;
                        background: var(--card-bg);
                        padding: 2rem;
                        gap: 1.5rem;
                        box-shadow: var(--shadow-md);
                        transform: translateY(-150%);
                        transition: transform 0.4s ease-in-out;
                        opacity: 0;
                    }
                    .nav-links.open {
                        transform: translateY(0);
                        opacity: 1;
                    }
                    .cart-text { display: inline; }
                }
                @media (min-width: 768px) {
                    .cart-text { display: none; }
                }
            `}} />
        </nav>
    );
};

export default Navbar;
