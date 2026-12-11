import { useSalvarPreset } from "./useSalvarPreset"

export const useSaveLog = () => {
    const salvarPreset = useSalvarPreset()

    return (logNameInputRef, setError, closeModal) => {
        const logName = logNameInputRef.current.value.trim()

        if (!logName) {
            setError("O campo está vazio, digite um nome para o log.")
            return
        }
    
        salvarPreset(logName)
        logNameInputRef.current.value = ""
        closeModal()
    }
}