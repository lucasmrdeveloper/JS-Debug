import "./Intro.css"

const Intro = () => (
    <section className="intro">
        <div className="intro__content">
            <p className="intro__label">Seus logs, do seu jeito</p>
            <h2 className="intro__title">
                Entenda o seu código com <span className="intro__highlight">mais clareza.</span>
            </h2>
        </div>
        <p className="intro__description">
            Acompanhe o fluxo do seu código usando console.log personalizados.
        </p>
    </section>
)

export default Intro
