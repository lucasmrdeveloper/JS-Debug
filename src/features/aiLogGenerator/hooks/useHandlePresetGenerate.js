import { useState } from "react"
import { useApplyLogToEditor } from "../../logTemplates/hooks/useApplyLogToEditor"
import { useNotificacao } from "../../../shared/hooks/useNotificacao"

export const useHandlePresetGenerate = (description) => {
    const [isGeneratingLog, setIsGeneratingLog] = useState(false)
    const applyLogToEditor = useApplyLogToEditor()
    const notificar = useNotificacao()

    const handleGenerate = async (e) => {
        e.preventDefault()
        
        const cleanDescription = description.trim()
        
        if (cleanDescription.length < 5) {
            notificar("Descreva o log que você precisa, com pelo menos 5 caracteres.")
            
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
            notificar("Houve um erro ao gerar o log.")
        } 
        finally {
            setIsGeneratingLog(false)
        }
    }

    return { handleGenerate, isGeneratingLog }
}