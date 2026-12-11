import SavedLogsList from "../features/presets/components/SavedLogsList"

import "../features/presets/styles/MyLogs.css"

const MyLogs = () => {
    return (
        <div className="meus-presets">
            <h2 className="meus-presets__titulo">Meus Logs</h2>
            <p className="meus-presets__descricao">Sua coleção de estilos salvos localmente para reutilização rápida.</p>

            <SavedLogsList />
        </div>
    )
}

export default MyLogs
