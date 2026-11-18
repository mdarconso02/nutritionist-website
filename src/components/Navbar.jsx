import "../styles/navbar.css";
import logo from "../assets/logo.png";
import { useEffect, useRef } from "react";
function Navbar() {
    const navbarRef = useRef(null);
    useEffect(() => {
        const navbar = navbarRef.current;

        // Se la Navbar non esiste, interrompiamo l'effetto
        if (!navbar) return;

        // Memorizziamo la posizione precedente dello scroll
        let lastScroll = window.scrollY;

        function updateScroll() {
            // Posizione attuale dello scroll
            const currentScroll = window.scrollY;

            // Determiniamo la direzione
            const scrollingDown = currentScroll > lastScroll;
            const scrollingUp = currentScroll < lastScroll;

            if (currentScroll <= 50) {
                navbar.classList.remove("nav-hidden");
                navbar.classList.remove("nav-scroll-up");
            } else if (scrollingDown) {
                navbar.classList.add("nav-hidden");
                navbar.classList.remove("nav-scroll-up");
            } else if (scrollingUp) {
                navbar.classList.remove("nav-hidden");
                navbar.classList.add("nav-scroll-up");
            }


            // Aggiorniamo la posizione precedente
            lastScroll = currentScroll;
        }

        // Registriamo l'evento
        window.addEventListener("scroll", updateScroll, { passive: true });

        // Cleanup
        return () => {
            window.removeEventListener("scroll", updateScroll);
        };

    }, []);

    return (

        <nav className="nav-bar" ref={navbarRef}>
            <div className="nav-left">
                <a href="#about" id="about-link"> CHI SONO </a>
                <a href="#services" id="services-link"> SERVIZI </a>
            </div>
            <div className="nav-logo">
                <a href="#home" className="logo-link">
                    <img src={logo} alt="Logo" />
                </a>
            </div>

            <div className="nav-right">
                <a href="#blog" id="blog-link"> BLOG </a>
                <a href="#contacts" id="contacts-link"> CONTATTI </a>
            </div>
        </nav>

    );
}

export default Navbar;
