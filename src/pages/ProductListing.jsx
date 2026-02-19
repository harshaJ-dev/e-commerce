import React, { useState } from 'react';
import { products } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { LayoutGrid, List, Filter } from 'lucide-react';
import './ProductListing.css';

const ProductListing = ({ theme }) => {
    const [view, setView] = useState('grid');
    const [priceRange, setPriceRange] = useState(3000);
    const [selectedCategories, setSelectedCategories] = useState([]);

    const handleCategoryChange = (category) => {
        setSelectedCategories(prev =>
            prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
        );
    };

    const themeProducts = products.filter(p =>
        p.theme === theme &&
        p.price <= priceRange &&
        (selectedCategories.length === 0 || selectedCategories.includes(p.category))
    );

    const uniqueCategories = [...new Set(products.filter(p => p.theme === theme).map(p => p.category))];

    // ELECTRONICS LISTING: Sidebar Sidebar
    if (theme === 'electronics') {
        return (
            <div className="product-listing-page container electronics-listing">
                <div className="listing-header">
                    <h1>Tech Catalog</h1>
                    <div className="listing-controls">
                        <span className="results-count">{themeProducts.length} Items Found</span>
                        <div className="view-toggle">
                            <LayoutGrid size={24} className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} />
                            <List size={24} className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} />
                        </div>
                    </div>
                </div>
                <div className="listing-layout">
                    <aside className="filters-sidebar tech-sidebar">
                        <h3><Filter size={20} /> Specs Filter</h3>
                        <div className="filter-group">
                            <label>Max Budget: ${priceRange}</label>
                            <input type="range" min="0" max="3000" value={priceRange} onChange={(e) => setPriceRange(e.target.value)} />
                        </div>
                        <div className="filter-group">
                            <h4>Hardware Type</h4>
                            <div className="checkbox-group">
                                {uniqueCategories.map(cat => (
                                    <label key={cat}>
                                        <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => handleCategoryChange(cat)} />
                                        {cat.toUpperCase()}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </aside>
                    <main className={`product-grid ${view} tech-grid`}>
                        {themeProducts.map(product => <ProductCard key={product.id} product={product} />)}
                    </main>
                </div>
            </div>
        );
    }

    // FASHION LISTING: Minimalist Top Bar, Central Grid
    if (theme === 'fashion') {
        return (
            <div className="product-listing-page container fashion-listing">
                <div className="fashion-listing-header">
                    <h1>The Lookbook</h1>
                    <div className="fashion-top-filters">
                        <select onChange={(e) => setPriceRange(e.target.value)} className="fashion-select">
                            <option value="3000">Filter Price</option>
                            <option value="100">Under $100</option>
                            <option value="500">Under $500</option>
                        </select>
                        <div className="fashion-cat-links">
                            {uniqueCategories.map(cat => (
                                <span
                                    key={cat}
                                    className={selectedCategories.includes(cat) ? 'active' : ''}
                                    onClick={() => handleCategoryChange(cat)}
                                >
                                    {cat}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <main className={`product-grid fashion-editorial-grid`}>
                    {themeProducts.map(product => <ProductCard key={product.id} product={product} />)}
                </main>
            </div>
        );
    }

    // GROCERY LISTING: Clean, Dense Grid
    return (
        <div className="product-listing-page container grocery-listing">
            <div className="grocery-listing-banner">
                <h1>Market Fresh</h1>
            </div>
            <div className="listing-layout grocery-layout-listing">
                <nav className="grocery-side-nav">
                    {uniqueCategories.map(cat => (
                        <div
                            key={cat}
                            className={`side-pill ${selectedCategories.includes(cat) ? 'active' : ''}`}
                            onClick={() => handleCategoryChange(cat)}
                        >
                            {cat}
                        </div>
                    ))}
                </nav>
                <main className="product-grid grocery-dense-grid">
                    {themeProducts.map(product => <ProductCard key={product.id} product={product} />)}
                </main>
            </div>
        </div>
    );
};

export default ProductListing;
