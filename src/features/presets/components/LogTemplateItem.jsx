import { useHandlePreset } from "../hooks/useHandlePreset"

const LogTemplateItem = ({ id, tipo, mensagem, cor }) => {
    const handlePreset = useHandlePreset()

    return (
        <button
            type="button"
            className={`preset__card preset__card--${id}`}
            onClick={() => handlePreset(mensagem, cor)}
        >
            <h2 className="preset-card__titulo">{tipo}</h2>
        </button>
    )
}

export default LogTemplateItem