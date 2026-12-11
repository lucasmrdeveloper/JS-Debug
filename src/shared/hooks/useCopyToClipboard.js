import { useState } from "react"
import { copiarCodigo } from "../utils/copiarCodigo"

export const useCopyToClipboard = () => {
    const [copied, setCopied] = useState(false)
    const [error, setError] = useState(false)

    const handleCopy = async (code) => {
        setCopied(false)
        setError(false)
        
        try {
            await copiarCodigo(code)
            setCopied(true)
    
            setTimeout(() => setCopied(false), 3000)
        } catch {
            setError(true)

            setTimeout(() => setError(false), 3000)
        }
    }
    
    return { handleCopy, copied, error }
}