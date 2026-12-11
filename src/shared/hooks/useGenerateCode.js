import { useContext } from "react"
import { EditorContext } from "../../context/EditorContext"

export const useGenerateCode = () => {
    const { editorConfig } = useContext(EditorContext)

    const { 
        message,
        textColor,
        backgroundColor,
        fontSize,
        fontWeight,
        padding,
        borderRadius,
        borderStyle,
    } = editorConfig

    const codigoGerado = `console.log(
    "%c${message}",
    "color: ${textColor};  background-color: ${backgroundColor};  font-size: ${fontSize};  font-weight: ${fontWeight};  padding: ${padding};  border-radius: ${borderRadius}; border: ${borderStyle};" \n)`
    
    return codigoGerado
}