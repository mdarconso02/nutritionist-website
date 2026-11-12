
import "../styles/home.css";
import nutri from "../assets/nutri.jpg";
import carousel2 from "../assets/carousel2.jpg";
import carousel3 from "../assets/carousel3.jpg";

function Home() {
  return (
    <>
    <section className="home" id="home">
<div className="text-card-home">
                <div className="text-title-home">
                    <h1>Benvenuto<br />
                        nel mio sito
                    </h1>
                </div>
                <div className="text-body-home">
                    <p>Consulenze nutrizionali personalizzate per aiutarti a<br />
                        costruire un rapporto consapevole con l'alimentazione.
                    </p>
                    <div className="home-buttons">
                        <a href="#contacts" className="btn-home">Prenota una consulenza</a>
                        <a href="login.html" className="btn-login">Area riservata</a>
                    </div>
                </div>
            </div>

        
            <div className="home-image" aria-label="Galleria immagini">
                <div className="home-image-track">
                    <img src={nutri} alt="Immagine di Giuseppe Palmisano"/>
                    <img src={carousel2} alt="" aria-hidden="true"/>
                    <img src={carousel3} alt="" aria-hidden="true"/>
                </div>
            </div>
</section>
            <section className="nutrition-marquee" aria-label="Nutrizione e benessere">
                <div className="marquee-track">

                    <div className="marquee-content">
                        <span>Nutrizione personalizzata</span>
                        <span className="marquee-star">✦</span>

                        <span>Il benessere parte da te</span>
                        <span className="marquee-star">✦</span>

                        <span>Prevenzione e salute</span>
                        <span className="marquee-star">✦</span>

                        <span>Nutri il tuo equilibrio</span>
                        <span className="marquee-star">✦</span>

                        <span>Educazione alimentare</span>
                        <span className="marquee-star">✦</span>

                        <span>La salute è un percorso</span>
                        <span className="marquee-star">✦</span>
                    </div>

                </div>
            </section>  
            </>
                );
                }
            export default Home;