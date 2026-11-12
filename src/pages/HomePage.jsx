import Home from "../components/Home.jsx";
import About from "../components/About.jsx";
import Services from "../components/services.jsx";
import Blog from "../components/Blog.jsx";
import Contacts from "../components/contacts.jsx";

function HomePage() {
    return (
        <>
            <Home />
            <About />
            <Services />    
        <Blog />
        <Contacts />
        </>
    );
}
export default HomePage;