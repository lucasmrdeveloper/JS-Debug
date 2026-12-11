import { useContext } from "react"
import { EditorContext } from "../../../context/EditorContext"

export const useUpdateEditorConfig = () => {
    const { setEditorConfig } = useContext(EditorContext)
    
    return (e) => {
        const field = e.target.id
        const value = e.target.value

        setEditorConfig(currentConfig => ({
            ...currentConfig,
            [field]: value
        })) 
    }
}