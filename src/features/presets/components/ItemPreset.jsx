import { useHandlePreset } from "../hooks/useHandlePreset"

const ItemPreset = ({ tipo, descricao, mensagem, cor }) => {
    const handlePreset = useHandlePreset()

    return (
        <button
            type="button"
            className="preset__card"
            style={{ backgroundColor: cor }} 
            onClick={() => handlePreset(mensagem, cor)}
        >
            <h2 className="preset-card__titulo">{tipo}</h2>
            <p className="preset-card__descricao">{descricao}</p>
        </button>
    )
}

export default ItemPreset