import SavedLogsList from "../features/savedLogs/components/SavedLogsList"

import "../features/savedLogs/styles/SavedLogs.css"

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
