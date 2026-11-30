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
                <code className="codigo__gerado">
                    {codigo}
                </code>
                
                {erro && (
                    <p className="codigo__erro"> 
                        Não foi possível copiar. Selecione o código e copie manualmente.
                    </p> 
                )}

                <div className="codigo__actions">
                    <CopyButton codigo={codigo}/>
                    <SaveButton />
                </div>
            </div>
        </div>
    )
}

export default CodigoGerado

