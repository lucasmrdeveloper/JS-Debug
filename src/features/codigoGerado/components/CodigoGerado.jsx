import { useGerarCodigo } from "../../../shared/hooks/useGerarCodigo"
import { useHandleCopiar } from "../../../shared/hooks/useHandleCopiar"

import BotaoCopiar from "../../../shared/components/BotãoCopiar"

import "../styles/CodigoGerado.css"

const CodigoGerado = () => {
    const codigo = useGerarCodigo()
    const { erro } = useHandleCopiar()

    return (
        <div className="codigo">
            <div className="codigo__painel">
                <BotaoCopiar codigo={codigo}/>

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

export default CodigoGerado

