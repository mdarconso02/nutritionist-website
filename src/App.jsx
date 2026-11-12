import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import { Routes, Route } from "react-router";
import LoginPage from "./pages/LoginPage.jsx";
function App() {
    return (
        <>
        <Navbar />
         <HomePage />
        </>
    );
}
       
export default App;