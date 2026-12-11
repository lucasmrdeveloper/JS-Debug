import { useContext } from "react"
import { EditorContext } from "../../context/EditorContext"

export const useConsolePreviewData = (item) => {
    const { editorConfig } = useContext(EditorContext)
    const previewData = item ?? editorConfig

    if (!previewData) return null

    return {
        message: previewData.message,

        styles : {
            conteudo: {
                padding: previewData.padding,
                backgroundColor: previewData.backgroundColor,
                borderRadius: previewData.borderRadius,
                border: previewData.borderStyle
            },

            texto: {
                color: previewData.textColor,
                fontSize: previewData.fontSize,
                fontWeight: previewData.fontWeight
            }
        }
    }
}