import "../styles/services.css";
function Services() {
    return (
        <>
         <section className="section-services" id="services">
            <p><span className="underlined-section hover-effect">SERVIZI</span></p>
            <h2>Di cosa mi occupo</h2>
            <div className="container-card">
                <div className="service-card-track">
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
        </section>
        </>
    );
}   
export default Services;