import React from 'react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
    const { cart, cartCount, totalPrice, removeFromCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Go to the products page to add some items!</p>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h1>Your Shopping Cart</h1>
            <div className="cart-items">
                {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.title} className="cart-item-image" />
                        <div className="cart-item-details">
                            <h3>{item.title}</h3>
                            <p className="cart-item-price">${item.price.toFixed(2)} x {item.quantity}</p>
                        </div>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                            Remove
                        </button>
                    </div>
                ))}
            </div>
            <div className="cart-summary">
                <div className="summary-row">
                    <span>Total Items:</span>
                    <span>{cartCount}</span>
                </div>
                <div className="summary-row total">
                    <span>Total Price:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                </div>
                <button className="checkout-btn">Proceed to Checkout</button>
            </div>
        </div>
    );
};

export default CartPage;
