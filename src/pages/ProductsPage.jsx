import React, { useState, useEffect, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import useDebounce from '../hooks/useDebounce';

const PRODUCTS_PER_PAGE = 12;

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState(['All']);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('default');
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const debouncedSearch = useDebounce(searchQuery, 400);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                if (!response.ok) throw new Error('Failed to fetch products');
                const data = await response.json();
                setProducts(data);

                const uniqueCategories = ['All', ...new Set(data.map(p => p.category))];
                setCategories(uniqueCategories);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Reset to page 1 when category or search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, debouncedSearch]);

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        // Search Filter
        if (debouncedSearch) {
            result = result.filter(p =>
                p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
            );
        }

        // Category Filter
        if (selectedCategory !== 'All') {
            result = result.filter(p => p.category === selectedCategory);
        }

        // Sorting
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating-high':
                result.sort((a, b) => b.rating.rate - a.rating.rate);
                break;
            case 'name-az':
                result.sort((a, b) => a.title.localeCompare(b.title));
                break;
            default:
                break;
        }

        return result;
    }, [products, debouncedSearch, selectedCategory, sortBy]);

    // Pagination logic
    const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE);
    const paginatedProducts = useMemo(() => {
        const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
        return filteredAndSortedProducts.slice(start, start + PRODUCTS_PER_PAGE);
    }, [filteredAndSortedProducts, currentPage]);

    if (error) return (
        <div className="error-container">
            <h2>Oops! Something went wrong</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
    );

    return (
        <div className="products-page">
            <header className="hero-banner">
                <div className="hero-content">
                    <h1>Discover Your Style</h1>
                    <p>Explore our curated collection of premium products</p>
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>
            </header>

            <div className="controls-section">
                <div className="category-chips">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`chip ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="sort-container">
                    <span>Sort by:</span>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="default">Default</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating-high">Rating: High to Low</option>
                        <option value="name-az">Name: A-Z</option>
                    </select>
                </div>
            </div>

            <div className="products-grid">
                {loading ? (
                    [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
                ) : paginatedProducts.length > 0 ? (
                    paginatedProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="no-results">
                        <h3>No products found for "{debouncedSearch}"</h3>
                        <p>Try adjusting your search or category filters</p>
                    </div>
                )}
            </div>

            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(p => p - 1)}
                        className="page-btn"
                    >
                        Previous
                    </button>
                    <span className="page-info">Page {currentPage} of {totalPages}</span>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(p => p + 1)}
                        className="page-btn"
                    >
                        Next
                    </button>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .hero-banner {
                    background: linear-gradient(135deg, #4F46E5 0%, #06B6D4 100%);
                    padding: 4rem 2rem;
                    border-radius: 20px;
                    color: white;
                    text-align: center;
                    margin-bottom: 2rem;
                }
                .hero-content h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
                .hero-content p { font-size: 1.1rem; opacity: 0.9; margin-bottom: 2rem; }
                .search-container {
                    position: relative;
                    max-width: 500px;
                    margin: 0 auto;
                }
                .search-container input {
                    width: 100%;
                    padding: 12px 20px 12px 45px;
                    border-radius: 50px;
                    border: none;
                    background: rgba(255, 255, 255, 0.2);
                    backdrop-filter: blur(10px);
                    color: white;
                    font-size: 1rem;
                    border: 1px solid rgba(255,255,255,0.3);
                }
                .search-container input::placeholder { color: rgba(255,255,255,0.7); }
                .search-icon {
                    position: absolute;
                    left: 15px;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 20px;
                    height: 20px;
                    color: rgba(255,255,255,0.7);
                }
                
                .controls-section {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }
                .category-chips {
                    display: flex;
                    gap: 0.75rem;
                    flex-wrap: wrap;
                }
                .chip {
                    padding: 8px 18px;
                    border-radius: 50px;
                    background: var(--card-bg);
                    border: 1px solid #E5E7EB;
                    color: var(--text-secondary);
                    font-weight: 500;
                    font-size: 0.9rem;
                    text-transform: capitalize;
                    transition: var(--transition);
                }
                .chip:hover { transform: scale(1.05); border-color: var(--primary); }
                .chip.active {
                    background: var(--primary);
                    color: white;
                    border-color: var(--primary);
                }
                
                .sort-container { display: flex; align-items: center; gap: 8px; font-weight: 500; }
                .sort-container select {
                    background: var(--card-bg);
                    padding: 8px 12px;
                    border-radius: 8px;
                    border: 1px solid #E5E7EB;
                    color: var(--text-primary);
                }

                .products-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 3rem;
                }
                
                .no-results {
                    grid-column: 1 / -1;
                    text-align: center;
                    padding: 4rem 2rem;
                    background: var(--card-bg);
                    border-radius: 16px;
                }
                
                .pagination {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 1.5rem;
                    margin-top: 2rem;
                }
                .page-btn {
                    padding: 8px 20px;
                    border-radius: 8px;
                    background: var(--primary);
                    color: white;
                    font-weight: 600;
                }
                .page-btn:disabled { opacity: 0.5; cursor: not-allowed; }
                .page-info { font-weight: 600; color: var(--text-secondary); }

                @media (max-width: 640px) {
                    .controls-section { flex-direction: column; align-items: flex-start; }
                    .sort-container { width: 100%; justify-content: space-between; }
                }
            `}} />
        </div>
    );
};

export default ProductsPage;
