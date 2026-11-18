import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import { Routes, Route } from "react-router";
import LoginPage from "./pages/LoginPage.jsx";
function App() {
    return (
  <Routes>
    <Route
      path="/"
      element={
        <>
          <Navbar />
          <HomePage />
        </>
      }
    />

    <Route path="/login" element={<LoginPage />} />
  </Routes>
);
}
       
export default App;