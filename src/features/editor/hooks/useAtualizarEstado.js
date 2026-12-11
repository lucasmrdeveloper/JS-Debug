import { useContext } from "react"
import { EditorContext } from "../../../context/EditorContext"

export const useAtualizarEstado = () => {
    const { setEditorConfig } = useContext(EditorContext)
    
    return (e) => {
        const campo = e.target.id
        const valor =  e.target.value

        setEditorConfig(currentConfig => ({
            ...currentConfig,
            [campo]: valor
        })) 
    }
}