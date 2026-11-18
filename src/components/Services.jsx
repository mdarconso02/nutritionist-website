import "../styles/services.css";
import { useEffect, useRef } from "react";
function Services() {
    const containerRef = useRef(null);
    const serviceTrackRef = useRef(null);
    const firstCardRef = useRef(null);
    const firstDuplicateRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const track = serviceTrackRef.current;
        const firstCard = firstCardRef.current;
        const firstDuplicate = firstDuplicateRef.current;


        if (!container || !track || !firstCard || !firstDuplicate) return;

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
            const firstCardX = firstCard.getBoundingClientRect().left;
            const firstDuplicateX = firstDuplicate.getBoundingClientRect().left;

            const width = firstDuplicateX - firstCardX;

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
            container.classList.add("dragging");
            container.setPointerCapture(event.pointerId);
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
            container.classList.remove("dragging");
        }

        container.addEventListener("mouseenter", handMouseEnter);
        container.addEventListener("mouseleave", handMouseLeave);
        container.addEventListener("pointerdown", handlePointerDown);
        container.addEventListener("pointermove", handlePointerMove);

        /*mouse o dito rilasciato*/
        container.addEventListener("pointerup", stopDragging);
        /*browser interrompe interazione*/
        container.addEventListener("pointercancel", stopDragging);
        /*elemento perde la cattura del puntatore*/
        container.addEventListener("lostpointercapture", stopDragging);

        let animationId = requestAnimationFrame(animate);

        return () => {
            /*interrompe il ciclo di animazione programmato*/
            cancelAnimationFrame(animationId);

            /*scollega la funzione dall'evento*/
            container.removeEventListener("mouseenter", handMouseEnter);
            container.removeEventListener("mouseleave", handMouseLeave);
            container.removeEventListener("pointermove", handlePointerMove);
            container.removeEventListener("pointerdown", handlePointerDown);
            container.removeEventListener("pointerup", stopDragging);
            container.removeEventListener("pointercancel", stopDragging);
            container.removeEventListener("lostpointercapture", stopDragging);
        }
    }, []);

    return (
        <>
            <section className="section-services" id="services">
                <p><span className="underlined-section hover-effect">SERVIZI</span></p>
                <h2>Di cosa mi occupo</h2>
                <div className="container-card" ref={containerRef}>
                    <div className="service-card-track" ref={serviceTrackRef}>
                        <div className="card-service" ref={firstCardRef}>
                            <h3>Consulenza nutrizionale</h3>
                            <p>Un percorso personalizzato basato sulle tue esigenze e sui tuoi obiettivi.</p>
                        </div>
                        <div className="card-service">
                            <h3>Piano alimentare</h3>
                            <p>Un piano costruito sulle tue abitudini, preferenze e necessità.</p>
                        </div>
                        <div className="card-service">
                            <h3>Educazione alimentare</h3>
                            <p>Impara a conoscere l'alimentazione e a fare scelte più consapevoli.</p>
                        </div>

                        <div className="card-service" aria-hidden="true" ref={firstDuplicateRef}>
                            <h3>Consulenza nutrizionale</h3>
                            <p>Un percorso personalizzato basato sulle tue esigenze e sui tuoi obiettivi.</p>
                        </div>
                        <div className="card-service">
                            <h3>Piano alimentare</h3>
                            <p>Un piano costruito sulle tue abitudini, preferenze e necessità.</p>
                        </div>
                        <div className="card-service">
                            <h3>Educazione alimentare</h3>
                            <p>Impara a conoscere l'alimentazione e a fare scelte più consapevoli.</p>
                        </div>

                        <div className="card-service">
                            <h3>Consulenza nutrizionale</h3>
                            <p>Un percorso personalizzato basato sulle tue esigenze e sui tuoi obiettivi.</p>
                        </div>
                        <div className="card-service">
                            <h3>Piano alimentare</h3>
                            <p>Un piano costruito sulle tue abitudini, preferenze e necessità.</p>
                        </div>
                        <div className="card-service">
                            <h3>Educazione alimentare</h3>
                            <p>Impara a conoscere l'alimentazione e a fare scelte più consapevoli.</p>
                        </div>
                </div>
            </div>
        </section >
        </>
    );
}
export default Services;