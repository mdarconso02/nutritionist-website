import "../styles/contacts.css";
function Contacts() {
    return (
        <>
         <section id="contacts" className="section-contacts">

            <div className="contact-card">
                <p><span className="underlined-section hover-effect">CONTATTI</span></p>
                <h2>Inizia il tuo <span className ="colour-word"> percorso</span></h2>
                <p>Hai bisogno di maggiori informazioni o vuoi prenotare una consulenza?<br />
                    Lasciami i tuoi dati e ti ricontatterò.</p>
                <h3>Studio</h3>
                Indirizzo dello studio
                <h3>Seguimi su</h3>
                Instagram<br />
                Facebook<br />
                LinkedIn<br />
            </div>

            <form className="contact-form" action="submit_form.php" method="post">
                <h3>Richiedi una consulenza</h3>
                <div className="contact-input">
                    <label htmlFor="nome">Nome</label><br />
                    <input type="text" id="nome" name="nome" placeholder="Inserisci il tuo nome"/><br />

                    <label htmlFor="email">Email</label><br />
                    <input type="email" id="email" name="email" placeholder="Inserisci l'email"/><br />

                    <label htmlFor="messaggio">Messaggio</label><br />
                    <textarea id="messaggio" name="messaggio"
                        placeholder="Scrivi una richiesta da inoltrarci"></textarea><br />
                </div>

                <button className="contact-button"> Richiedi di essere ricontattato </button>
            </form>


        </section>
        </>
    );
}
export default Contacts;