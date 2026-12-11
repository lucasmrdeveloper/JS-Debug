import { useContext } from "react"
import { EditorContext } from "../../context/EditorContext"

export const useConsolePreviewData = (item) => {
    const { editorConfig } = useContext(EditorContext)
    const dados = item ?? editorConfig

    if (!dados) return null

    return {
        message: dados.message,

        styles : {
            conteudo: {
                padding: dados.padding,
                backgroundColor: dados.backgroundColor,
                borderRadius: dados.borderRadius,
                border: dados.borderStyle
            },

            texto: {
                color: dados.textColor,
                fontSize: dados.fontSize,
                fontWeight: dados.fontWeight
            }
        }
    }
}