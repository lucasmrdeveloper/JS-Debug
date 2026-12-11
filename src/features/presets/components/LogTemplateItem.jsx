import { useHandlePreset } from "../hooks/useHandlePreset"

const LogTemplateItem = ({ id, type, message, color }) => {
    const handlePreset = useHandlePreset()

    return (
        <button
            type="button"
            className={`preset__card preset__card--${id}`}
            onClick={() => handlePreset(message, color)}
        >
            <h2 className="preset-card__titulo">{type}</h2>
        </button>
    )
}

export default LogTemplateItem