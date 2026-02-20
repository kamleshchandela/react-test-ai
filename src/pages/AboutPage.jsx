import React from 'react';

const AboutPage = () => {
    return (
        <div className="about-container">
            <h1>About E-Shop</h1>
            <section className="about-section">
                <h2>Our Motivation</h2>
                <p>
                    This mini eCommerce application was built as a demonstration of React skills,
                    specifically focusing on state management with Context API, routing with React Router,
                    and integration with external APIs.
                </p>
            </section>
            <section className="about-section">
                <h2>API Usage</h2>
                <p>
                    We use the <strong>FakeStore API</strong> for fetching all product data.
                    FakeStore API is a free online REST API that you can use whenever you need
                    some pseudo-real data for your eCommerce or shopping website.
                </p>
                <p>
                    Features utilized:
                    <ul>
                        <li>Product Listing</li>
                        <li>Category Filtering</li>
                        <li>Dynamic Image Loading</li>
                    </ul>
                </p>
            </section>
            <section className="about-section">
                <h2>Tech Stack</h2>
                <ul>
                    <li>React (Functional Components & Hooks)</li>
                    <li>React Router for SPA Navigation</li>
                    <li>Context API for Cart Management</li>
                    <li>LocalStorage for Persistence</li>
                    <li>CSS3 for Modern Layouts</li>
                </ul>
            </section>
        </div>
    );
};

export default AboutPage;
