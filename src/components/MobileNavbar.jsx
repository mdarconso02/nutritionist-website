import { useState } from "react";
import "../styles/mobile-navbar.css";

function MobileNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="mobile-navbar">
            <div className="mobile-navbar-header">
                <span>Logo</span>

                <button
                    type="button"
                    className="mobile-menu-button"
                    aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen(prev => !prev)}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {menuOpen && (
                <div id="mobile-navigation" className="mobile-navbar-links">
                    <a href="/#home" onClick={() => setMenuOpen(false)}>Home</a>
                    <a href="/#about" onClick={() => setMenuOpen(false)}>Chi sono</a>
                    <a href="/#services" onClick={() => setMenuOpen(false)}>Servizi</a>
                    <a href="/#blog" onClick={() => setMenuOpen(false)}>Blog</a>
                    <a href="/#contacts" onClick={() => setMenuOpen(false)}>Contatti</a>
                </div>
            )}
        </nav>
    );
}

export default MobileNavbar;