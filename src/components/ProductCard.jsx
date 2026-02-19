import React from 'react';
import { Star } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
                <span className="category-tag">{product.category}</span>
                <h3>{product.name}</h3>
                <div className="product-meta">
                    <span className="price">${product.price}</span>
                    <div className="rating">
                        <Star size={16} fill="var(--color-secondary)" color="var(--color-secondary)" />
                        <span>{product.rating}</span>
                    </div>
                </div>
                <button className="add-btn">Add to Cart</button>
            </div>
        </div>
    );
};

export default ProductCard;
