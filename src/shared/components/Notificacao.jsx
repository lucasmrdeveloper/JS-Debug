import "../styles/Notificacao.css"

const Notificacao = ({ texto }) => {
    return (
        <div className="notificacao">
            <p>{texto}</p>
        </div>
    )
}

export default Notificacao