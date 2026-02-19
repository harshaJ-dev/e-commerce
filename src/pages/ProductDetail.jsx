import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/mockData';
import { Star, ChevronLeft, ShoppingCart, Heart } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = ({ theme }) => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id)) || products[0];

    // ELECTRONICS DETAIL: Technical/Tabbed feel
    if (theme === 'electronics') {
        return (
            <div className="product-detail-page container electronics-detail">
                <Link to="/products" className="back-link"><ChevronLeft size={20} /> Back to Catalog</Link>
                <div className="detail-layout tech-layout">
                    <div className="product-gallery tech-gallery">
                        <div className="main-image tech-img-main">
                            <img src={product.image} alt={product.name} />
                        </div>
                    </div>
                    <div className="product-details tech-details">
                        <span className="tech-badge">CORE UNIT</span>
                        <h1>{product.name}</h1>
                        <div className="tech-specs-mini">
                            <div><span>OS:</span> NeuralOS</div>
                            <div><span>Core:</span> FusionX</div>
                        </div>
                        <p className="price tech-price">${product.price}</p>
                        <button className="add-cart-btn tech-add">Initialize Purchase</button>
                        <div className="tech-reviews">
                            <h3>Uptime Logs</h3>
                            <div className="log-entry">"Unit performs above expectations." - System Admin</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // FASHION DETAIL: Editorial/Spacious
    if (theme === 'fashion') {
        return (
            <div className="product-detail-page fashion-detail">
                <div className="fashion-split-layout">
                    <div className="fashion-gallery-full">
                        <img src={product.image} alt={product.name} />
                    </div>
                    <div className="fashion-info-panel">
                        <Link to="/products" className="fashion-back">← Back</Link>
                        <span className="fashion-cat-label">{product.category}</span>
                        <h1 className="fashion-title">{product.name}</h1>
                        <p className="fashion-price-label">${product.price}</p>
                        <div className="fashion-desc">
                            <p>Artisanal craftsmanship meets contemporary design. This {product.name} is a testament to style and quality.</p>
                        </div>
                        <button className="fashion-buy-btn">Acquire Piece</button>
                        <div className="fashion-reviews">
                            <h3>Reflections</h3>
                            <p>"A timeless addition to any wardrobe."</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // GROCERY DETAIL: Simple/Functional
    return (
        <div className="product-detail-page container grocery-detail">
            <Link to="/products" className="back-link"><ChevronLeft size={20} /> Back to Market</Link>
            <div className="detail-layout grocery-simple-layout">
                <div className="product-gallery">
                    <img src={product.image} alt={product.name} className="grocery-img-detail" />
                </div>
                <div className="product-details">
                    <h1>{product.name}</h1>
                    <p className="grocery-unit">Quantity: 1-pack / 500g</p>
                    <p className="price">${product.price}</p>
                    <div className="grocery-counter">
                        <button>-</button><span>1</span><button>+</button>
                    </div>
                    <button className="add-cart-btn grocery-add">Add to Basket</button>
                    <div className="grocery-safety">
                        <p>✓ Sustainably Sourced</p>
                        <p>✓ Freshness Guaranteed</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
