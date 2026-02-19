import React from 'react';
import { ShoppingCart, User, Search, Store } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ theme, setTheme }) => {

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <div className="logo">
                    <Store size={28} color="var(--color-primary)" />
                    <span>{theme.charAt(0).toUpperCase() + theme.slice(1)} Store</span>
                </div>

                <div className="search-bar">
                    <input type="text" placeholder="Search products..." />
                    <Search className="search-icon" size={20} />
                </div>

                <div className="nav-actions">
                    <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        className="theme-selector"
                    >
                        <option value="electronics">Electronics</option>
                        <option value="fashion">Fashion</option>
                        <option value="grocery">Grocery</option>
                    </select>

                    <div className="icon-badge">
                        <ShoppingCart size={24} />
                        <span className="badge">0</span>
                    </div>
                    <User size={24} />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
