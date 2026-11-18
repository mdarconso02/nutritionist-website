import "../styles/login-style.css";
import { Link } from "react-router";
function LoginPage() {
    return (
        <>
            <header>
                <div class="logo">
                    <img src="/src/assets/logo.png" alt="LogoPalmisano" />
                    <h1> Accedi alla tua area riservata! </h1>
                    <Link to="/" className="back-home">
                        <span className="login-arrow">←</span>
                        Torna alla home
                    </Link>
                </div>
            </header>


            <section class="card-login">
                <h2>Inserisci le tue credenziali </h2>

                <label for="Mail">Mail</label><br />
                <input type="mail" id="mail" name="mail" placeholder="Inserisci la mail" /><br />
                <label for="Password">Password</label><br />
                <input type="password" id="password" name="password" placeholder="Inserisci la password" /> <br />
                <button class="login-button"> Log in </button>
            </section>

        </>
    );
}

export default LoginPage;