import { useContext } from "react"
import { EstadoContext } from "../../context/EstadoContext"

export const useGerarCodigo = () => {
    const { estado } = useContext(EstadoContext)

    const { 
        message,
        textColor,
        backgroundColor,
        fontSize,
        fontWeight,
        padding,
        borderRadius,
        borderStyle,
    } = estado

    const codigoGerado = `console.log(
    "%c${message}",
    "color: ${textColor};  background-color: ${backgroundColor};  font-size: ${fontSize};  font-weight: ${fontWeight};  padding: ${padding};  border-radius: ${borderRadius}; border: ${borderStyle};" \n)`
    
    return codigoGerado
}