import { useGerarCodigo } from "../../../shared/hooks/useGerarCodigo"
import { useHandleCopiar } from "../../../shared/hooks/useHandleCopiar"

import CopyButton from "../../../shared/components/CopyButton"
import SaveButton from "../../../shared/components/SaveButton"

import "../styles/CodigoGerado.css"

const CodigoGerado = () => {
    const codigo = useGerarCodigo()
    const { erro } = useHandleCopiar()

    return (
        <div className="codigo">
            <div className="codigo__painel">
                <div className="codigo__header">
                    <span className="codigo__titulo">Código Gerado</span>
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

                <div className="codigo__actions">
                    <SaveButton />
                </div>
            </div>
        </div>
    )
}

export default CodigoGerado

