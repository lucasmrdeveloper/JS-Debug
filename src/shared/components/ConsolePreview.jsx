import { useConsolePreviewData } from "../hooks/useConsolePreviewData"

import "../styles/ConsolePreview.css"

const ConsolePreview  = ({ item }) => {
    const preview = useConsolePreviewData(item)
    
    return (
        <div className="preview__console" style={preview.styles.conteudo}>
            <p style={preview.styles.texto}>{preview.message}</p>
        </div> 
    )
}

export default ConsolePreview