import React, { useState } from "react";
import "./Header.css";

const NAV_LINKS = [
  { name: "Collection", href: "#collection" },
  { name: "Shop", href: "#shop" },
  { name: "Material", href: "#material" },
  { name: "Categories", href: "#categories" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header">

        <div className="header-container">

          {/* Logo */}
          <div className="logo">
            <img src="/images/flowers.jpg" alt="flower logo" />
          </div>

          {/* Desktop Navigation */}
          <nav className="nav-menu">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">

            <input
              type="text"
              placeholder="Search..."
              className="search-input"
            />

            <button className="btn-search">
              Search
            </button>

            <div className="icon-group">
              <a href="#">🛒</a>
              <a href="#" className="btn-login">
                Customer Login
              </a>
            </div>

            {/* Hamburger */}
            <div
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>

          </div>

        </div>

      </header>

      {/* Mobile Side Menu */}

      <nav className={`side-menu ${menuOpen ? "open" : ""}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}

          <li>
            <a href="#">Customer Login</a>
          </li>
        </ul>
      </nav>

      {/* Overlay */}

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Header;