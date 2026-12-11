import { useContext } from "react"
import { EstadoContext } from "../../context/EstadoContext"

export const useFormatarDadosPreview = (item) => {
    const { estado } = useContext(EstadoContext)
    const dados = item ?? estado

    if (!dados) return null

    return {
        message: dados.message ?? dados.mensagem,

        styles : {
            conteudo: {
                padding: dados.padding ?? dados.espacamento,
                backgroundColor: dados.backgroundColor ?? dados.corFundo,
                borderRadius: dados.borderRadius ?? dados.raioBorda,
                border: dados.borderStyle ?? dados.borda
            },

            texto: {
                color: dados.textColor ?? dados.corTexto,
                fontSize: dados.fontSize ?? dados.tamanhoFonte,
                fontWeight: dados.fontWeight ?? dados.pesoFonte
            }
        }
    }
}