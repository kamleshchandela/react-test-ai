import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const ProductCard = ({ product }) => {
    const { addToCart, isInCart, updateQuantity, cartItems } = useCart();
    const { showToast } = useToast();
    const [isAdded, setIsAdded] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const cartItem = cartItems.find(item => item.id === product.id);
    const inCart = !!cartItem;

    const handleAddToCart = () => {
        addToCart({ ...product, quantity });
        setIsAdded(true);
        showToast(`🛍️ ${product.title.substring(0, 25)}... added!`);
        setTimeout(() => setIsAdded(false), 1500);
    };

    const handleIncrement = (e) => {
        e.stopPropagation();
        if (inCart) {
            updateQuantity(product.id, cartItem.quantity + 1);
        } else {
            setQuantity(prev => prev + 1);
        }
    };

    const handleDecrement = (e) => {
        e.stopPropagation();
        if (inCart) {
            updateQuantity(product.id, Math.max(0, cartItem.quantity - 1));
        } else {
            setQuantity(prev => Math.max(1, prev - 1));
        }
    };

    const renderStars = (rate) => {
        const fullStars = Math.floor(rate);
        return (
            <div className="stars">
                {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < fullStars ? 'star-filled' : 'star-empty'}>
                        ★
                    </span>
                ))}
            </div>
        );
    };

    const originalPrice = (product.price * 1.2).toFixed(2);
    const discount = 17; // Mocked discount for aesthetic

    return (
        <div className="product-card">
            <div className="image-container">
                <span className="category-badge">{product.category}</span>
                <img src={product.image} alt={product.title} />
            </div>

            <div className="card-content">
                <h3 className="product-title" title={product.title}>{product.title}</h3>

                <div className="rating-row">
                    {renderStars(product.rating?.rate || 0)}
                    <span className="review-count">({product.rating?.count || 0} reviews)</span>
                </div>

                <div className="price-row">
                    <span className="current-price">₹{(product.price * 80).toLocaleString()}</span>
                    <span className="original-price">₹{(originalPrice * 80).toLocaleString()}</span>
                    <span className="discount-tag">{discount}% OFF</span>
                </div>

                <div className="card-actions">
                    <div className="qty-selector">
                        <button onClick={handleDecrement}>−</button>
                        <span>{inCart ? cartItem.quantity : quantity}</span>
                        <button onClick={handleIncrement}>+</button>
                    </div>

                    <button
                        className={`add-btn ${isAdded ? 'added' : ''} ${inCart ? 'in-cart' : ''}`}
                        onClick={handleAddToCart}
                    >
                        {isAdded ? '✓ Added!' : inCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .product-card {
                    background: var(--card-bg);
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: var(--shadow-sm);
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }
                .product-card:hover {
                    transform: translateY(-6px);
                    box-shadow: var(--shadow-lg);
                }
                .image-container {
                    height: 220px;
                    background: #F3F4F6;
                    position: relative;
                    padding: 1.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .image-container img {
                    max-height: 100%;
                    max-width: 100%;
                    object-fit: contain;
                    mix-blend-mode: multiply;
                }
                .category-badge {
                    position: absolute;
                    top: 12px;
                    left: 12px;
                    background: var(--card-bg);
                    padding: 4px 10px;
                    border-radius: 20px;
                    font-size: 0.7rem;
                    text-transform: uppercase;
                    font-weight: 700;
                    color: var(--text-secondary);
                    box-shadow: var(--shadow-sm);
                }
                .card-content {
                    padding: 1.25rem;
                    display: flex;
                    flex-direction: column;
                    flex-grow: 1;
                }
                .product-title {
                    font-size: 0.95rem;
                    margin-bottom: 0.5rem;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    height: 2.8rem;
                }
                .rating-row {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    margin-bottom: 0.75rem;
                }
                .stars { color: #ccc; font-size: 0.9rem; }
                .star-filled { color: #fbbf24; }
                .review-count { font-size: 0.75rem; color: var(--text-secondary); }
                
                .price-row {
                    display: flex;
                    align-items: baseline;
                    gap: 8px;
                    margin-top: auto;
                    margin-bottom: 1rem;
                }
                .current-price {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: var(--primary);
                }
                .original-price {
                    font-size: 0.85rem;
                    color: var(--text-secondary);
                    text-decoration: line-through;
                }
                .discount-tag {
                    font-size: 0.75rem;
                    color: var(--success);
                    font-weight: 600;
                }
                .card-actions {
                    display: flex;
                    gap: 8px;
                }
                .qty-selector {
                    display: flex;
                    align-items: center;
                    background: var(--bg-color);
                    border-radius: 8px;
                    overflow: hidden;
                    border: 1px solid var(--text-secondary);
                    opacity: 0.7;
                }
                .qty-selector button {
                    padding: 0 10px;
                    height: 100%;
                    background: none;
                    font-size: 1rem;
                }
                .qty-selector span {
                    min-width: 30px;
                    text-align: center;
                    font-weight: 600;
                    font-size: 0.9rem;
                }
                .add-btn {
                    flex-grow: 1;
                    padding: 10px;
                    border-radius: 8px;
                    background: var(--primary);
                    color: white;
                    font-weight: 600;
                    font-size: 0.9rem;
                }
                .add-btn.added { background: var(--success); }
                .add-btn.in-cart {
                    background: transparent;
                    border: 2px solid var(--primary);
                    color: var(--primary);
                }
                body.dark .image-container { background: #374151; }
            `}} />
        </div>
    );
};

export default ProductCard;
