import { useGenerateCode } from "../../../shared/hooks/useGenerateCode"
import { useCopyToClipboard } from "../../../shared/hooks/useCopyToClipboard"

import CopyButton from "../../../shared/components/CopyButton"

import "../styles/GeneratedCode.css"

const GeneratedCode = () => {
    const code = useGenerateCode()
    const { error } = useCopyToClipboard()

    return (
        <div className="codigo">
            <div className="codigo__painel">
                <div className="codigo__header">
                    <span className="codigo__titulo">Javascript</span>
                    <CopyButton codigo={code} className="codigo__copiar" />   
                </div>

                <code className="codigo__gerado">
                    {code}
                </code>
                
                {error && (
                    <p className="codigo__erro"> 
                        Não foi possível copiar. Selecione o código e copie manualmente.
                    </p> 
                )}
            </div>
        </div>
    )
}

export default GeneratedCode

