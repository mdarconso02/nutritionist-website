import "../styles/about.css";
function About() {
    return (
        <>
        <section id="about"className="about-section">
            <div className="about-card">
                <p><span className="underlined-section hover-effect">CHI SONO</span></p>
                <h2>Il mio <span className="underlined-title">approccio</span> alla nutrizione</h2>
                <p>Mi chiamo Palmisano e sono un nutrizionista specializzato nell'aiutare le persone a raggiungere i
                    loro obiettivi di salute e benessere attraverso un'alimentazione equilibrata e uno stile di vita
                    sano.<br />
                    <br />
                    Con anni di esperienza nel campo della nutrizione, offro consulenze personalizzate per supportarti
                    nel tuo percorso verso una vita più sana.
                </p>
            </div>

            <div className="about-carousel" aria-label="Galleria: 1 di 4">
                <div className="about-carousel-viewport">
                    <div className="about-carousel-track">
                        <div className="about-slide" role="group" aria-label="Card 1 di 4"></div>
                        <div className="about-slide" role="group" aria-label="Card 2 di 4" aria-hidden="true"></div>
                        <div className="about-slide" role="group" aria-label="Card 3 di 4" aria-hidden="true"></div>
                        <div className="about-slide" role="group" aria-label="Card 4 di 4" aria-hidden="true"></div>
                    </div>
                </div>

                <div className="about-carousel-controls">
                    <button className="about-carousel-button" type="button" data-direction="-1" aria-label="Card precedente"
                        disabled>&larr;</button>
                    <button className="about-carousel-button" type="button" data-direction="1"
                        aria-label="Card successiva">&rarr;</button>
                </div>
            </div>
        </section>
        </>
    );
}   
export default About; 