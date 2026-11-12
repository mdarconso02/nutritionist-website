import "../styles/navbar.css";
import logo from "../assets/logo.png";
function Navbar() {
  return (
    
       <nav className="nav-bar">
            <div className="nav-left">
                <a href="#about" id="about-link"> CHI SONO </a>
                <a href="#services" id="services-link"> SERVIZI </a>
            </div>
            <div className="nav-logo">
                <a href="#home" className="logo-link">
                    <img src={logo} alt="Logo"/>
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
