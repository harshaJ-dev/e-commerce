import React from 'react';
import { products, categories } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = ({ theme }) => {
    const themeCategories = categories[theme] || [];
    const featuredProducts = products.filter(p => p.theme === theme).slice(0, 4);


    if (theme === 'electronics') {
        return (
            <div className="home-page electronics-layout">
                <section className="hero tech-hero">
                    <div className="container">
                        <div className="hero-grid">
                            <div className="hero-text">
                                <h1>The Future is Here</h1>
                                <p>Discover the latest in cutting-edge technology and gadgets.</p>
                                <div className="tech-stats">
                                    <span>8K Resolution</span>
                                    <span>Neural Core</span>
                                    <span>AI Driven</span>
                                </div>
                                <button className="cta-btn tech-btn">Explore Now</button>
                            </div>
                            <div className="hero-image-box">
                                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80" alt="Tech" />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="categories-sidebar-mini">
                    <div className="container mini-grid">
                        <h2 className="section-title-sm">Quick Access</h2>
                        <div className="mini-categories">
                            {themeCategories.map(cat => (
                                <div key={cat.id} className="mini-card">
                                    <span>{cat.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="featured-section">
                    <div className="container">
                        <h2 className="section-title">Latest Tech</h2>
                        <div className="product-grid tech-grid">
                            {featuredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        );
    }


    if (theme === 'fashion') {
        return (
            <div className="home-page fashion-layout">
                <section className="editorial-hero">
                    <div className="hero-large-img">
                        <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80" alt="Fashion" />
                        <div className="editorial-overlay">
                            <h1>Spring Collection 2026</h1>
                            <p>Elegance redefined for the modern soul.</p>
                            <button className="editorial-btn">View Collection</button>
                        </div>
                    </div>
                </section>

                <section className="fashion-intro">
                    <div className="container intro-flex">
                        <div className="intro-text">
                            <h2>Artisan Crafted</h2>
                            <p>Every piece is chosen with care to ensure the highest quality and style.</p>
                        </div>
                        <div className="intro-image">
                            <img src="https://images.unsplash.com/photo-1445205170230-053b832140ad?w=600&q=80" alt="Fashion Detail" />
                        </div>
                    </div>
                </section>

                <section className="featured-section asymmetric">
                    <div className="container">
                        <h2 className="section-title">The Boutique</h2>
                        <div className="fashion-product-list">
                            {featuredProducts.map((product, index) => (
                                <div key={product.id} className={`fashion-card-wrapper ${index % 2 === 0 ? 'even' : 'odd'}`}>
                                    <ProductCard product={product} theme={theme} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        );
    }


    return (
        <div className="home-page grocery-layout">
            <section className="simple-hero">
                <div className="container hero-search">
                    <h1>Freshness Delivered</h1>
                    <p>Farm-to-table groceries delivered right to your doorstep.</p>
                    <div className="hero-search-box">
                        <input type="text" placeholder="Search for fruits, milk, bread..." />
                        <button>Search</button>
                    </div>
                </div>
            </section>

            <section className="grocery-categories">
                <div className="container">
                    <div className="cat-scroll">
                        {themeCategories.map(cat => (
                            <div key={cat.id} className="grocery-cat-pill">
                                <span>{cat.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="featured-section dense">
                <div className="container">
                    <h2 className="section-title">Weekly Essentials</h2>
                    <div className="grocery-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
