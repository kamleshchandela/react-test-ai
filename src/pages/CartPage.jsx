import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
    const {
        cartItems,
        cartCount,
        cartTotal,
        updateQuantity,
        removeFromCart
    } = useCart();
    const navigate = useNavigate();
    const [couponCode, setCouponCode] = useState('');
    const [isCouponApplied, setIsCouponApplied] = useState(false);
    const [removingId, setRemovingId] = useState(null);

    // Dynamic calculations
    const subtotal = cartTotal * 80; // Assuming API price is in USD, converting to INR
    const shipping = subtotal > 999 ? 0 : 99;
    const gst = subtotal * 0.18;
    const discount = isCouponApplied ? (subtotal + shipping + gst) * 0.10 : 0;
    const finalTotal = subtotal + shipping + gst - discount;

    const handleApplyCoupon = () => {
        if (couponCode.toUpperCase() === 'SHOPZEN10') {
            setIsCouponApplied(true);
        } else {
            alert('Invalid Coupon Code');
        }
    };

    const handleRemove = (id) => {
        setRemovingId(id);
        setTimeout(() => {
            removeFromCart(id);
            setRemovingId(null);
        }, 3000); // Allow fade-out animation
    };

    const handleCheckout = () => {
        window.alert("🎉 Order Placed Successfully!");
    };

    if (cartItems.length === 0) {
        return (
            <div className="empty-cart-state">
                <div className="empty-illustration">🛒</div>
                <h2>Your cart is lonely!</h2>
                <p>Looks like you haven't added anything yet.</p>
                <button className="start-shopping-btn" onClick={() => navigate('/')}>
                    Start Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h1 className="page-title">Shopping Cart ({cartCount} items)</h1>

            <div className="cart-layout">
                {/* Left Column: Items */}
                <div className="cart-items-column">
                    {cartItems.map((item) => (
                        <div
                            key={item.id}
                            className={`cart-item-card ${removingId === item.id ? 'removing' : ''}`}
                        >
                            <img src={item.image} alt={item.title} className="item-img" />

                            <div className="item-info">
                                <span className="item-category">{item.category}</span>
                                <h3 className="item-title">{item.title}</h3>
                                <p className="item-price">₹{(item.price * 80).toLocaleString()} / item</p>
                            </div>

                            <div className="item-controls">
                                <div className="qty-picker">
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                </div>
                                <button className="trash-btn" onClick={() => handleRemove(item.id)} title="Remove item">
                                    🗑️
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Column: Summary Panel */}
                <div className="cart-summary-column">
                    <div className="summary-panel sticky-panel">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toLocaleString()}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span className={shipping === 0 ? 'free-text' : ''}>
                                {shipping === 0 ? 'FREE' : `₹${shipping}`}
                            </span>
                        </div>
                        <div className="summary-row">
                            <span>GST (18%)</span>
                            <span>₹{gst.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                        </div>

                        {isCouponApplied && (
                            <div className="summary-row discount">
                                <span>Coupon (SHOPZEN10)</span>
                                <span>− ₹{discount.toLocaleString()}</span>
                            </div>
                        )}

                        <hr />

                        <div className="summary-row total-row">
                            <span>Total Amount</span>
                            <span>₹{finalTotal.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                        </div>

                        <div className="coupon-section">
                            <input
                                type="text"
                                placeholder="Enter coupon code"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value)}
                                disabled={isCouponApplied}
                            />
                            <button onClick={handleApplyCoupon} disabled={isCouponApplied}>
                                {isCouponApplied ? 'Applied' : 'Apply'}
                            </button>
                        </div>

                        {isCouponApplied && <p className="coupon-success">Coupon applied! 10% OFF</p>}

                        <button className="checkout-btn" onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>

                        <Link to="/" className="continue-shopping">
                            ← Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .cart-page { max-width: 1100px; margin: 0 auto; }
                .page-title { margin-bottom: 2rem; font-size: 1.75rem; }

                .cart-layout {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2rem;
                }

                @media (min-width: 992px) {
                    .cart-layout { grid-template-columns: 65% 35%; }
                }

                /* Items List */
                .cart-items-column { display: flex; flex-direction: column; gap: 1rem; }
                .cart-item-card {
                    background: var(--card-bg);
                    padding: 1.5rem;
                    border-radius: 16px;
                    display: grid;
                    grid-template-columns: 80px 1fr auto;
                    align-items: center;
                    gap: 1.5rem;
                    box-shadow: var(--shadow-sm);
                    transition: all 0.5s ease;
                }
                .cart-item-card.removing {
                    opacity: 0;
                    transform: translateX(-20px);
                }
                .item-img { width: 80px; height: 80px; object-fit: contain; border-radius: 8px; }
                .item-category { font-size: 0.7rem; text-transform: uppercase; color: var(--text-secondary); font-weight: 700; }
                .item-title { font-size: 1rem; margin: 4px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
                .item-price { font-weight: 600; color: var(--primary); font-size: 0.9rem; }
                
                .item-controls { display: flex; align-items: center; gap: 1rem; }
                .qty-picker { display: flex; align-items: center; background: var(--bg-color); border-radius: 8px; border: 1px solid #E5E7EB; }
                .qty-picker button { padding: 5px 12px; background: none; font-size: 1.1rem; }
                .qty-picker span { min-width: 30px; text-align: center; font-weight: 600; }
                .trash-btn { font-size: 1.25rem; transition: var(--transition); }
                .trash-btn:hover { transform: scale(1.2); filter: hue-rotate(150deg); }

                /* Summary Panel */
                .summary-panel {
                    background: var(--card-bg);
                    padding: 2rem;
                    border-radius: 16px;
                    box-shadow: var(--shadow-sm);
                }
                .sticky-panel { position: sticky; top: 100px; }
                .summary-panel h3 { margin-bottom: 1.5rem; font-size: 1.25rem; border-bottom: 1px solid #E5E7EB; padding-bottom: 1rem; }
                .summary-row { display: flex; justify-content: space-between; margin-bottom: 1rem; font-weight: 500; color: var(--text-secondary); }
                .summary-row.total-row { color: var(--text-primary); font-size: 1.25rem; font-weight: 700; margin-top: 1rem; }
                .free-text { color: var(--success); font-weight: 700; }
                .discount { color: var(--success); }
                
                .coupon-section { display: flex; gap: 8px; margin: 1.5rem 0; }
                .coupon-section input { flex-grow: 1; padding: 10px; border: 1px solid #E5E7EB; border-radius: 8px; font-size: 0.9rem; }
                .coupon-section button { padding: 0 15px; background: var(--text-primary); color: white; border-radius: 8px; font-weight: 600; }
                .coupon-success { font-size: 0.85rem; color: var(--success); margin-bottom: 1rem; font-weight: 600; }
                
                .checkout-btn {
                    width: 100%;
                    padding: 1rem;
                    border-radius: 12px;
                    background: linear-gradient(135deg, #4F46E5 0%, #4338CA 100%);
                    color: white;
                    font-weight: 700;
                    font-size: 1rem;
                    margin-bottom: 1rem;
                    transition: transform 0.2s;
                }
                .checkout-btn:active { transform: scale(0.98); }
                .continue-shopping { display: block; text-align: center; color: var(--primary); font-weight: 600; font-size: 0.9rem; margin-top: 0.5rem; }

                /* Empty state */
                .empty-cart-state { text-align: center; padding: 5rem 0; }
                .empty-illustration { font-size: 5rem; margin-bottom: 1.5rem; }
                .empty-cart-state h2 { font-size: 1.75rem; margin-bottom: 0.5rem; }
                .empty-cart-state p { color: var(--text-secondary); margin-bottom: 2rem; }
                .start-shopping-btn { padding: 12px 30px; background: var(--primary); color: white; border-radius: 30px; font-weight: 700; font-size: 1rem; }
            `}} />
        </div>
    );
};

export default CartPage;
