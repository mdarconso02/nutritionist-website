import "../styles/blog.css";
function Blog() {
    return (
        <>
<section id="blog" className="blog-section">
            <p><span className="underlined-section hover-effect">BLOG</span></p>
            <h2>Consigli per il tuo benessere</h2>
            <p>Approfondimenti, consigli e ricette per aiutarti a vivere l'alimentazione in modo più consapevole.</p>
        <div className="blog-container">
            <article className="blog-card">

                <div className="blog-card-image"></div>

                <div className="blog-card-content">

                    <div className="blog-card-info">
                        <span className="blog-category">ALIMENTAZIONE</span>
                        <span className="blog-reading">5 min di lettura</span>
                    </div>

                    <h3>Come costruire un'alimentazione equilibrata</h3>
                    <p>Alcuni semplici principi per organizzare la propria alimentazione in modo equilibrato e
                        sostenibile.
                    </p>
                    <a className="blog-card-link" href="blog.html">
                        <span>Leggi l'articolo</span>
                        <span className="blog-arrow">↗</span>
                    </a>
                </div>
            </article>

            <article className="blog-card">

                <div className  ="blog-card-image"></div>

                <div className="blog-card-content">

                    <div className="blog-card-info">
                        <span className="blog-category">RICETTE</span>
                        <span className="blog-reading">5 min di lettura</span>
                    </div>

                    <h3>Idee per una colazione sana</h3>
                    <p>Idee semplici e gustose per iniziare la giornata con una colazione equilibrata.</p>
                    <a className="blog-card-link" href="blog.html">
                        <span>Leggi l'articolo</span>
                        <span className="blog-arrow">↗</span>
                    </a>        
                </div>
            </article>

            <article className="blog-card">

                <div className="blog-card-image"></div>

                <div className="blog-card-content">

                    <div className="blog-card-info">
                        <span className="blog-category">BENESSERE</span>
                        <span className="blog-reading">5 min di lettura</span>
                    </div>

                    <h3>Perché è importante ascoltare il proprio corpo</h3>
                    <p> Imparare a riconoscere fame, sazietà e bisogni del proprio corpo.</p>
                    <a className="blog-card-link" href="blog.html">
                        <span>Leggi l'articolo</span>
                        <span className="blog-arrow">↗</span>
                        </a>
                </div>
            </article>
            </div>
            
        </section>
        </>
    );
}
export default Blog;