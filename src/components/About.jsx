import "../styles/about.css";
import { useState, useEffect, useRef } from "react";
function About() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [totalSlides, setTotalSlides] = useState(0);
    const aboutCarouselRef = useRef(null);

    // Recupera il numero di slide presenti
    useEffect(() => {
        const carousel = aboutCarouselRef.current;
        if (!carousel) return;

        const slides = carousel.querySelectorAll(".about-slide");
        setTotalSlides(slides.length);
    }, []);

    // Aggiorna gli attributi di accessibilità
    useEffect(() => {
        const carousel = aboutCarouselRef.current;
        if (!carousel) return;

        const slides = carousel.querySelectorAll(".about-slide");

        carousel.setAttribute(
            "aria-label",
            `Galleria: ${currentSlide + 1} di ${slides.length}`
        );

        slides.forEach((slide, index) => {
            const isCurrentSlide = index === currentSlide;

            slide.setAttribute("aria-hidden", String(!isCurrentSlide));
            slide.inert = !isCurrentSlide;
        });

    }, [currentSlide]);

    // Freccia sinistra
    function previousSlide() {
        setCurrentSlide(prev => Math.max(0, prev - 1));
    }

    // Freccia destra
    function nextSlide() {
        setCurrentSlide(prev => Math.min(totalSlides - 1, prev + 1));
    }

    return (
        <>
            <section id="about" className="about-section">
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

                <div className="about-carousel" aria-label="Galleria: 1 di 4" ref={aboutCarouselRef}>
                    <div className="about-carousel-viewport">
                        <div className="about-carousel-track"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            <div className="about-slide" role="group" aria-label="Card 1 di 4"></div>
                            <div className="about-slide" role="group" aria-label="Card 2 di 4" aria-hidden="true"></div>
                            <div className="about-slide" role="group" aria-label="Card 3 di 4" aria-hidden="true"></div>
                            <div className="about-slide" role="group" aria-label="Card 4 di 4" aria-hidden="true"></div>
                        </div>
                    </div>


                    <div className="about-carousel-controls">
                        <button
                            className="about-carousel-button"
                            type="button"
                            data-direction="-1"
                            aria-label="Card precedente"
                            onClick={previousSlide}
                            disabled={currentSlide === 0}
                        >
                            &larr;
                        </button>

                        <button
                            className="about-carousel-button"
                            type="button"
                            data-direction="1"
                            aria-label="Card successiva"
                            onClick={nextSlide}
                            disabled={currentSlide >= totalSlides - 1}
                        >
                            &rarr;
                        </button>
                    </div>

                </div>
            </section>
        </>
    );
}
export default About; 