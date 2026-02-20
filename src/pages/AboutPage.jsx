import React from 'react';

const AboutPage = () => {
    const techStack = [
        { name: 'React', icon: '⚛️' },
        { name: 'React Router', icon: '🛣️' },
        { name: 'Context API', icon: '🧠' },
        { name: 'FakeStore API', icon: '☁️' },
        { name: 'LocalStorage', icon: '💾' },
    ];

    const features = [
        { title: 'Product Filtering', desc: 'Real-time category filtering and live search.', icon: '🔍' },
        { title: 'Cart Management', desc: 'Full persistent cart functionality with quantity controls.', icon: '🛒' },
        { title: 'Persistent Storage', desc: 'Saves your cart and theme preferences locally.', icon: '💾' },
        { title: 'Responsive Design', desc: 'Optimized for mobile, tablet, and desktop views.', icon: '📱' },
    ];

    return (
        <div className="about-page">
            <header className="about-hero">
                <h1 className="gradient-text">About ShopZen</h1>
                <p>Shop Smarter. Live Better.</p>
            </header>

            <div className="about-content">
                <section className="about-card intro-card">
                    <h2>Our Mission</h2>
                    <p>
                        ShopZen is a high-performance e-commerce demonstration platform built to showcase
                        modern web development practices. Our goal is to provide a seamless,
                        lightning-fast shopping experience with a premium aesthetic.
                    </p>
                </section>

                <section className="tech-stack-section">
                    <h2>Tech Stack</h2>
                    <div className="tech-grid">
                        {techStack.map(tech => (
                            <div key={tech.name} className="tech-chip">
                                <span>{tech.icon}</span>
                                {tech.name}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="about-card api-card">
                    <h2>Powering Data</h2>
                    <p>
                        All product data is dynamically fetched from the <strong>FakeStore API</strong>.
                        This allows us to simulate a real-world inventory management system
                        including ratings, categories, and synchronized product details.
                    </p>
                    <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer" className="api-link">
                        Learn more about Fakestore API →
                    </a>
                </section>

                <section className="features-section">
                    <h2>Key Features</h2>
                    <div className="features-list">
                        {features.map(f => (
                            <div key={f.title} className="feature-row">
                                <div className="feature-icon">{f.icon}</div>
                                <div className="feature-info">
                                    <h3>{f.title}</h3>
                                    <p>{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <footer className="about-footer">
                <p>Built with ❤️ using React</p>
            </footer>

            <style dangerouslySetInnerHTML={{
                __html: `
                .about-page {
                    max-width: 800px;
                    margin: 0 auto;
                    padding-bottom: 4rem;
                }
                .about-hero {
                    text-align: center;
                    padding: 3rem 0;
                }
                .gradient-text {
                    font-size: 3rem;
                    background: linear-gradient(135deg, #4F46E5, #06B6D4);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    margin-bottom: 0.5rem;
                }
                .about-hero p {
                    font-size: 1.25rem;
                    color: var(--text-secondary);
                    font-weight: 500;
                }
                
                .about-content { display: flex; flex-direction: column; gap: 2.5rem; }
                
                .about-card {
                    background: var(--card-bg);
                    padding: 2.5rem;
                    border-radius: 20px;
                    box-shadow: var(--shadow-md);
                }
                .about-card h2 { margin-bottom: 1rem; color: var(--primary); }
                .about-card p { line-height: 1.7; color: var(--text-secondary); font-size: 1.05rem; }
                
                .tech-stack-section h2 { text-align: center; margin-bottom: 1.5rem; }
                .tech-grid {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 1rem;
                    justify-content: center;
                }
                .tech-chip {
                    background: var(--card-bg);
                    padding: 10px 20px;
                    border-radius: 50px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-weight: 600;
                    box-shadow: var(--shadow-sm);
                    border: 1px solid #E5E7EB;
                }
                
                .api-link {
                    display: inline-block;
                    margin-top: 1.5rem;
                    color: var(--primary);
                    font-weight: 700;
                    text-decoration: none;
                }
                .api-link:hover { text-decoration: underline; }
                
                .features-list { display: flex; flex-direction: column; gap: 1.5rem; }
                .feature-row {
                    display: flex;
                    gap: 1.5rem;
                    align-items: flex-start;
                    background: var(--card-bg);
                    padding: 1.5rem;
                    border-radius: 16px;
                    box-shadow: var(--shadow-sm);
                }
                .feature-icon {
                    background: var(--bg-color);
                    width: 50px;
                    height: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 12px;
                    font-size: 1.5rem;
                }
                .feature-info h3 { margin-bottom: 4px; font-size: 1.1rem; }
                .feature-info p { color: var(--text-secondary); font-size: 0.95rem; }
                
                .about-footer {
                    margin-top: 5rem;
                    text-align: center;
                    padding-top: 2rem;
                    border-top: 1px solid #E5E7EB;
                    color: var(--text-secondary);
                    font-weight: 500;
                }
            `}} />
        </div>
    );
};

export default AboutPage;
