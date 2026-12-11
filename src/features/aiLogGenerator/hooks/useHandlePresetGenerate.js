import { useState } from "react"
import { useApplyLogToEditor } from "../../logTemplates/hooks/useApplyLogToEditor"
import { useNotification } from "../../../shared/hooks/useNotification"

export const useHandlePresetGenerate = (description) => {
    const [isGeneratingLog, setIsGeneratingLog] = useState(false)
    const applyLogToEditor = useApplyLogToEditor()
    const notify = useNotification()

    const handleGenerate = async (e) => {
        e.preventDefault()
        
        const cleanDescription = description.trim()
        
        if (cleanDescription.length < 5) {
            notify("Descreva o log que você precisa, com pelo menos 5 caracteres.")
            
            return
        }
        
        setIsGeneratingLog(true)
    
        try {
            const presetResponse = await fetch("/api/presets/generate", {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json",
                },
                body: JSON.stringify({ description:  cleanDescription })
            })
    
            if (!presetResponse.ok) {
                throw new Error(`Falha na API: ${presetResponse.status}`)
            }
            
            const { mensagem: message, corFundo: backgroundColor } = await presetResponse.json()
    
            applyLogToEditor(message, backgroundColor)
        }
        catch {
            notify("Houve um erro ao gerar o log.")
        } 
        finally {
            setIsGeneratingLog(false)
        }
    }

    return { handleGenerate, isGeneratingLog }
}