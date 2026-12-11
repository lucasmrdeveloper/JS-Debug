import { useGenerateCode } from "../../../shared/hooks/useGenerateCode"
import { useHandleCopiar } from "../../../shared/hooks/useHandleCopiar"

import CopyButton from "../../../shared/components/CopyButton"

import "../styles/GeneratedCode.css"

const GeneratedCode = () => {
    const codigo = useGenerateCode()
    const { erro } = useHandleCopiar()

    return (
        <div className="codigo">
            <div className="codigo__painel">
                <div className="codigo__header">
                    <span className="codigo__titulo">Javascript</span>
                    <CopyButton codigo={codigo} className="codigo__copiar" />   
                </div>

                <code className="codigo__gerado">
                    {codigo}
                </code>
                
                {erro && (
                    <p className="codigo__erro"> 
                        Não foi possível copiar. Selecione o código e copie manualmente.
                    </p> 
                )}
            </div>
        </div>
    )
}

export default GeneratedCode

