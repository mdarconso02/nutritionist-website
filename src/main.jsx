import { BrowserRouter } from "react-router";
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import './styles/style.css';
import './styles/responsive.css';


const root = createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);