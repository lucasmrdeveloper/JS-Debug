import { useApplyLogToEditor } from "../hooks/useApplyLogToEditor"

const LogTemplateItem = ({ id, type, message, color }) => {
    const applyLogToEditor = useApplyLogToEditor()

    return (
        <button
            type="button"
            className={`preset__card preset__card--${id}`}
            onClick={() => applyLogToEditor(message, color)}
        >
            <h2 className="preset-card__titulo">{type}</h2>
        </button>
    )
}

export default LogTemplateItem