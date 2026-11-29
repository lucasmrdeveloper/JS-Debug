import { EstadoProvider } from "../../context/EstadoContext"
import { PresetProvider } from "../../context/PresetContext"
import { NotificacaoProvider} from "../../context/NotificacaoContext"

export const AppProviders = ({ children }) => {
    return (
        <EstadoProvider>
            <PresetProvider>
                <NotificacaoProvider>
                    {children}
                </NotificacaoProvider>
            </PresetProvider>
        </EstadoProvider>
    )
}