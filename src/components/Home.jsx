import "../styles/home.css";
import nutri from "../assets/nutri.jpg";
import carousel2 from "../assets/carousel2.jpg";
import carousel3 from "../assets/carousel3.jpg";
import { Link } from "react-router";
import { useState, useEffect, useRef } from "react";

function Home() {

    /*stati del carosello iniziale delle immagini*/
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isResetting, setIsResetting] = useState(false);

    const marqueeRef = useRef(null); /*gestisce le interazioni dell'utente*/
    const trackRef = useRef(null); /*sposta il contenitore*/
    const originalRef = useRef(null); /*misura la larghezza del contenitore originale*/

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % 4);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    console.log("Valore attuale :", currentSlide);

    function handleTransitionEnd(event) {
        if (
            event.target !== event.currentTarget ||
            event.propertyName !== "transform" ||
            currentSlide !== 3
        ) {
            return;
        }

        setIsResetting(true);
        setCurrentSlide(0);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setIsResetting(false);
            });
        })
    };

    useEffect(() => {
        const marquee = marqueeRef.current;
        const track = trackRef.current;
        const original = originalRef.current;

        /* se uno dei 3 non esiste interrompi l'esecuzione*/
        if (!marquee || !track || !original) return;

        /*distanza percorsa dal marquee (let perchè cambia di continuo) e 
        di quanti px aumentare la posizione ad ogni frame*/
        let position = 0;
        const speed = 0.6;
        let isHovering = false;
        let isDragging = false;
        /*coordinata orizzontale del punto in cui inizia il trascinamento*/
        let startX = 0;
        /*poisizione del marquee quando inizia il trascinamento*/
        let startPosition = 0;

        /*per impedire alla posizione di superare la larghezza di un gruppo di */
        function normalizePosition(value) {
            const width = original.getBoundingClientRect().width;

            if (!width) return 0;

            return ((value % width) + width) % width;
        }

        function animate() {

            if (!isHovering && !isDragging) {
                position += speed;
            }
            /*mantiene lo spostamento all'interno di un ciclo*/
            position = normalizePosition(position);

            /*sposta visivamente il marquee verso sinistra*/
            track.style.transform = `translateX(${-position}px)`;

            /*richiede al browser di eseguire la funzione al prossimo frame*/
            animationId = requestAnimationFrame(animate);

        }

        function handMouseEnter() {
            isHovering = true;
        }

        function handMouseLeave() {
            isHovering = false;
        }

        function handlePointerDown(event) {
            if (event.pointerType === "mouse" && event.button !== 0) {
                return;
            }
            isDragging = true;
            startX = event.clientX;
            startPosition = position;
            marquee.classList.add("dragging");
            marquee.setPointerCapture(event.pointerId);
        }

        function handlePointerMove(event) {
            // Interrompe la funzione se non stiamo trascinando
            if (!isDragging) return;

            // Calcola lo spostamento del mouse
            const movement = event.clientX - startX;

            // Aggiorna la posizione del marquee
            position = normalizePosition(startPosition - movement);
        }

        function stopDragging() {
            isDragging = false;
            marquee.classList.remove("dragging");
        }

        marquee.addEventListener("mouseenter", handMouseEnter);
        marquee.addEventListener("mouseleave", handMouseLeave);
        marquee.addEventListener("pointerdown", handlePointerDown);
        marquee.addEventListener("pointermove", handlePointerMove);

        /*mouse o dito rilasciato*/
        marquee.addEventListener("pointerup", stopDragging);
        /*browser interrompe interazione*/
        marquee.addEventListener("pointercancel", stopDragging);
        /*elemento perde la cattura del puntatore*/
        marquee.addEventListener("lostpointercapture", stopDragging);

        let animationId = requestAnimationFrame(animate);

        return () => {
            /*interrompe il ciclo di animazione programmato*/
            cancelAnimationFrame(animationId);

            /*scollega la funzione dall'evento*/
            marquee.removeEventListener("mouseenter", handMouseEnter);
            marquee.removeEventListener("mouseleave", handMouseLeave);
            marquee.removeEventListener("pointermove", handlePointerMove);
            marquee.removeEventListener("pointerdown", handlePointerDown);
            marquee.removeEventListener("pointerup", stopDragging);
            marquee.removeEventListener("pointercancel", stopDragging);
            marquee.removeEventListener("lostpointercapture", stopDragging);
        }
    }, []);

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
                            <Link to="/login" className="btn-login">
                                Area riservata
                            </Link>
                        </div>
                    </div>
                </div>


                <div className="home-image" aria-label="Galleria immagini">
                    <div className="home-image-track"
                        style={{
                            transform: `translateX(-${currentSlide * (100)}%)`,
                            transition: isResetting ? 'none' : undefined
                        }}
                        onTransitionEnd={handleTransitionEnd}>
                        <img src={nutri} alt="Immagine di Giuseppe Palmisano" />
                        <img src={carousel2} alt="" aria-hidden="true" />
                        <img src={carousel3} alt="" aria-hidden="true" />
                        <img src={nutri} alt="" aria-hidden="true" />
                    </div>
                </div>
            </section>
            <section className="nutrition-marquee" aria-label="Nutrizione e benessere" ref={marqueeRef}>
                <div className="marquee-track" ref={trackRef}>

                    <div className="marquee-content" ref={originalRef}>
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
                    <div className="marquee-content" aria-hidden="true">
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