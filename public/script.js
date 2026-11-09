//si esegue il codice JS solo quando il borwser ha terminato il caricamento e l'interpretazione dell'HTML 
document.addEventListener("DOMContentLoaded", () => {

    //dichiarazione delle variabili che contengono i riferimenti agli elementi HTML della pagina
    const navbar = document.querySelector(".nav-bar");
    const home = document.querySelector("#home");
    const homeText = document.querySelector(".text-card-home");
    const homeImage = document.querySelector(".home-image");
    const homeImageTrack = document.querySelector(".home-image-track");
    const serviceTrack = document.querySelector(".service-card-track");
    const aboutCarousel = document.querySelector(".about-carousel");

    //CAROSELLO IMMAGINI NELLA HOME 

    //controllo esistenza dell'elemento homeImageTrack e verifica che l'utente non abbia impostato la preferenza per ridurre le animazioni
    if (homeImageTrack && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
       //creazione di un duplicato del primo elemento figlio di homeImageTrack per creare un effetto di scorrimento infinito (prima immagine che appare dopo l'ultima)
        const firstSlideClone = homeImageTrack.firstElementChild.cloneNode(true);
        //rendiamo il duplicato ignorabile dagli screen readersli
        firstSlideClone.setAttribute("aria-hidden", "true");
        firstSlideClone.alt = "";
        //aggiunta del duplicato alla fine del contenitore homeImageTrack
        homeImageTrack.append(firstSlideClone);
        //creazione di un array contenente tutti gli elementi figli di homeImageTrack (tutte le immagini) compreso il duplicato
        const slides = Array.from(homeImageTrack.children);
        //indice array
        let currentSlide = 0;

        //funzione (setInterval) eseguita ogni 4 secondi per cambiare l'immagine visualizzata
        window.setInterval(() => {
            currentSlide += 1;
            //applicazione della trasformazione CSS per spostare il contenitore delle immagini verso sinistra in base all'indice dell'immagine corrente
            homeImageTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            //controllo se l'immagine corrente è l'ultima (il duplicato del primo elemento)
            if (currentSlide === slides.length - 1) {
                //attende che lo scorrimento finisca prima di resettare la posizione del contenitore delle immagini e l'indice dell'immagine corrente
                homeImageTrack.addEventListener("transitionend", () => {
                    //impedisce di mostrare il movimento di ritorno
                    homeImageTrack.style.transition = "none";
                    //reset del carosello alla prima immagine con contatore azzerato
                    homeImageTrack.style.transform = "translateX(0)";
                    currentSlide = 0;
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            homeImageTrack.style.transition = "";
                        });
                    });
                }, { //gestore dell'evento eseguito una sola volta 
                    once: true });
            }
        }, 4000);
    }

//CAROSELLO SEZIONE ABOUT

    if (aboutCarousel) {
        const track = aboutCarousel.querySelector(".about-carousel-track");
        const slides = Array.from(aboutCarousel.querySelectorAll(".about-slide"));
        const buttons = Array.from(aboutCarousel.querySelectorAll(".about-carousel-button"));
        let currentSlide = 0;

        //funzione per mostrare la slide corrispondente all'indice fornito
        function showSlide(index) {
            currentSlide = index;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            aboutCarousel.setAttribute("aria-label", `Galleria: ${currentSlide + 1} di ${slides.length}`);
            
            //si esaminano tutte le slide, determinando quella corrente e la posizione
            slides.forEach((slide, slideIndex) => {
                const isCurrentSlide = slideIndex === currentSlide;
                //si imposta l'attributo aria-hidden per nascondere le slide non correnti agli screen reader
                slide.setAttribute("aria-hidden", String(!isCurrentSlide));
                //si imposta l'attributo inert per rendere le slide non interattive se non sono la slide corrente
                slide.inert = !isCurrentSlide;
            });

            //si esaminano tutti i pulsanti, per non andare oltre la prima o l'ultima slide, disabilitando i pulsanti di navigazione se necessario
            buttons.forEach((button) => {
                //si ottiene la direzione del pulsante (precedente o successivo) dal dataset
                const direction = Number(button.dataset.direction);
                button.disabled =
                //si disabilita il pulsante se si è alla prima slide e si preme il pulsante precedente, o se si è all'ultima slide e si preme il pulsante successivo
                    (direction < 0 && currentSlide === 0) ||
                    (direction > 0 && currentSlide === slides.length - 1);
            });
        }

        buttons.forEach((button) => {
            button.addEventListener("click", () => {
                //al click del pulsante, viene chiamata la funzione showSlide con l'indice della slide successiva o precedente in base al valore del dataset del pulsante
                showSlide(currentSlide + Number(button.dataset.direction));
            });
        });
    }

    //CAROSELLO CARD SERVIZI
    if (serviceTrack) {
        const originalCards = Array.from(serviceTrack.children);
        //scorriamo tutte le card originali e creiamo un duplicato di ciascuna e aggiungendole al contenitore serviceTrack
        originalCards.forEach((card) => {
            const duplicate = card.cloneNode(true);
            duplicate.setAttribute("aria-hidden", "true");
            serviceTrack.append(duplicate);
        });
        //memorizziamo il riferimento al primo duplicato per calcolare la larghezza del ciclo di scorrimento
        const firstClone = serviceTrack.children[originalCards.length];

        //memorizziamo il riferimento al contenitore principale (esterno) delle card per gestire gli eventi di hover e drag
        //quindi capire l'ultima posizione prima che l'utente interagisca con il carosello
        //closest permette di cercare un elemento HTML risalendo la struttura della pagina, partendo dall'elemento che abbiamo selezionato
        const container = serviceTrack.closest(".container-card");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let position = 0;
        let isHovering = false;
        let isDragging = false;
        let startX = 0;
        let startPosition = 0;

        //si assicura che il contenitore delle card abbia una larghezza sufficiente per coprire l'intera area visibile, duplicando le card originali se necessario
        function ensureTrackCoverage() {
            //calcoliamo la larghezza del ciclo di scorrimento (distanza tra la prima card originale e il primo duplicato)
            const cycleWidth = firstClone.offsetLeft - originalCards[0].offsetLeft;
            //verifica se la larghezza del ciclo è valida (non zero) prima di procedere con la duplicazione delle card
            if (!cycleWidth) {
                return;
            }
            //duplichiamo le card originali finché la larghezza del contenitore delle card non è sufficiente a coprire l'intera area visibile
            while (serviceTrack.scrollWidth < cycleWidth + container.clientWidth) {
                originalCards.forEach((card) => {
                    const duplicate = card.cloneNode(true);
                    duplicate.setAttribute("aria-hidden", "true");
                    serviceTrack.append(duplicate);
                });
            }
        }
        //richiamo la funzione immediatamente e ogni volta che si ridimensiona la finestra del browser per garantire che il contenitore delle card sia sempre sufficientemente largo
        ensureTrackCoverage();
        window.addEventListener("resize", ensureTrackCoverage);
        //calcola la distanza, in pixel, tra la prima card originale e la prima card duplicata
        function getCycleWidth() {
            return firstClone.offsetLeft - originalCards[0].offsetLeft;
        }

        //serve a mantenere la posizione orizzontale delle card all'interno della lunghezza di un ciclo completo per continuare all'infinito
        //normalizePosition permette di ricominciare lo spostamento da zero ogni volta che completiamo
        //la larghezza di una sequenza originale, sfruttando le card duplicate per rendere il ritorno invisibile
        function normalizePosition(value) {
            const cycleWidth = getCycleWidth();
            //? forma abbreviata dell'if, se cycleWidth è diverso da zero, calcola la posizione normalizzata, altrimenti restituisce 0
            return cycleWidth ? ((value % cycleWidth) + cycleWidth) % cycleWidth : 0;
        }

        //controlla che le card possano muoversi automaticamente solo se l'utente non sta interagendo con il carosello 
        function animateServiceCards() {
            if (!isHovering && !isDragging && !reducedMotion.matches) {
                position += 0.6;
            }

            position = normalizePosition(position);
            serviceTrack.style.transform = `translateX(${-position}px)`;
            //mantiene attivo il movimento delle card richiamando la funzione animateServiceCards ad ogni frame di animazione
            requestAnimationFrame(animateServiceCards);
        }
        //avvia l'animazione delle card per la prima volta
        requestAnimationFrame(animateServiceCards);

        //controlla se il mouse è sopra il carosello per fermare lo scorrimento automatico
        container.addEventListener("mouseenter", () => {
            isHovering = true;
        });

        container.addEventListener("mouseleave", () => {
            isHovering = false;
        });

        //gestione del trascinamento delle card con il mouse o il touch
        container.addEventListener("pointerdown", (event) => {
            //verifica che il pulsante del mouse premuto sia il sinistro 
            if (event.pointerType === "mouse" && event.button !== 0) {
                return;
            }

            isDragging = true;
            //salva la coordinata X iniziale del puntatore 
            startX = event.clientX;
            startPosition = position;

            container.classList.add("dragging");
            //mantiene associati al contenitore gli eventi del puntatore anche se il puntatore esce dall'area del contenitore 
            container.setPointerCapture(event.pointerId);
        });

        //calcola la nuova posizione delle card in base al movimento del puntatore durante il trascinamento
        container.addEventListener("pointermove", (event) => {
            if (isDragging) {
                position = normalizePosition(startPosition - (event.clientX - startX));
            }
        });

        //indica la fine del trascinamento, rimuovendo la classe "dragging" e rilasciando il puntatore catturato
        function stopDragging() {
            isDragging = false;
            container.classList.remove("dragging");
        }
        //indica la fine del trascinamento alle funzioni che richiamavano stopDragging
        container.addEventListener("pointerup", stopDragging);
        container.addEventListener("pointercancel", stopDragging);
        container.addEventListener("lostpointercapture", stopDragging);
    }


    // ANIMAZIONE INIZIALE DELLA HOME ENTRANDO DA SINISTRA IL TESTO E DA DESTRA L'IMMAGINE
    if (home) {
        home.classList.add("animazione-home");
    }
    if (home) {
        //? evita errore se homeImage è null
        //getAnimations recupera le animazioni associate all'immagine Home
    const initialAnimation = homeImage?.getAnimations()
        //cerca tra le animazioni attive quella che ha un effetto associato 
        //find seleziona la prima animazione che possiede un effetto e viene salvata in initialAnimation
        .find(animation => animation.effect);

    if (initialAnimation) {
        initialAnimation.finished.then(() => {
            home.classList.remove("animazione-home");
            //aggiorna gli elementi della home in base alla posizione di scorrimento
            updateScroll();
        }).catch(() => {});
    }
}

    // POSIZIONE PRECEDENTE DELLO SCROLL
    let lastScroll = window.scrollY;

    // AGGIORNAMENTO ANIMAZIONI DURANTE LO SCROLL
    function updateScroll() {

        const currentScroll = window.scrollY;
        const scrollingDown = currentScroll > lastScroll;
        const scrollingUp = currentScroll < lastScroll;

        // ANIMAZIONE PROGRESSIVA HOME
        if (home && homeText && homeImage) {
            //restituisce informazioni sulla posizione e sulle dimensioni di un elemento HTML rispetto alla finestra visibile del browser
            const homeBounds = home.getBoundingClientRect();

            // Percentuale di avanzamento dello scroll
            //progress indica la percentuale di avanzamento dello scroll tra 0 e 1
            //math.min e math.max limitano il valore di progress tra 0 e 1, evitando valori negativi o superiori a 1
            const progress = Math.min(
                1,
                Math.max(0, -homeBounds.top / (homeBounds.height * 0.9))
            );

            // Distanza massima di uscita in pixel
            const distanza = 250;

            // Movimento progressivo
            homeText.style.transform =
                `translateX(${-progress * distanza}px)`;

            homeImage.style.transform =
                `translateX(${progress * distanza}px)`;

            // Trasparenza progressiva
            homeText.style.opacity = 1 - progress;
            homeImage.style.opacity = 1 - progress;
        }

        // GESTIONE NAVBAR DURANTE LO SCROLL
        if (navbar) {
            if (currentScroll <= 50) {
                navbar.classList.remove("nav-hidden");
                navbar.classList.remove("nav-scroll-up");

            } else if (scrollingDown) {
                navbar.classList.add("nav-hidden");
                navbar.classList.remove("nav-scroll-up");

            } else if (scrollingUp) {
                navbar.classList.remove("nav-hidden");
                navbar.classList.add("nav-scroll-up");
            }
        }

        lastScroll = currentScroll;
    }

    window.addEventListener("scroll", updateScroll, { passive: true });

//FASCIA SCORREVOLE NELLA HOME CON SCRITTE
const marquee = document.querySelector(".nutrition-marquee");
const track = document.querySelector(".marquee-track");

if (marquee && track) {

    const original = track.querySelector(".marquee-content");

    // Duplichiamo il contenuto per creare lo scorrimento infinito
    const clone = original.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);

    let position = 0;
    let speed = 0.6;

    let isHovering = false;
    let isDragging = false;
    let startX = 0;
    let startPosition = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    // Mantiene la posizione all'interno di un ciclo completo
    function normalizePosition(value) {
        const width = original.getBoundingClientRect().width;
        if (!width) return 0;

        return ((value % width) + width) % width;
    }

    // Animazione automatica
    function animate() {

        if (!isHovering && !isDragging && !reducedMotion.matches) {
            position += speed;
        }

        position = normalizePosition(position);

        track.style.transform = `translateX(${-position}px)`;

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

    // Ferma lo scorrimento al passaggio del mouse
    marquee.addEventListener("mouseenter", () => {
        isHovering = true;
    });

    // Riprende lo scorrimento quando il mouse esce
    marquee.addEventListener("mouseleave", () => {
        isHovering = false;
    });

    // Inizio trascinamento
    marquee.addEventListener("pointerdown", (event) => {

        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        isDragging = true;
        startX = event.clientX;
        startPosition = position;

        marquee.classList.add("dragging");
        marquee.setPointerCapture(event.pointerId);
    });

    // Movimento manuale
    marquee.addEventListener("pointermove", (event) => {

        if (!isDragging) return;

        const movement = event.clientX - startX;

        position = normalizePosition(startPosition - movement);
    });

    // Fine trascinamento
    function stopDragging() {
        isDragging = false;
        marquee.classList.remove("dragging");
    }

    marquee.addEventListener("pointerup", stopDragging);
    marquee.addEventListener("pointercancel", stopDragging);
    marquee.addEventListener("lostpointercapture", stopDragging);

}
});