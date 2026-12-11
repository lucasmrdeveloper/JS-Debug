import { EditorProvider } from "../../context/EditorContext"
import { PresetProvider } from "../../context/PresetContext"
import { NotificacaoProvider} from "../../context/NotificacaoContext"

export const AppProviders = ({ children }) => (
    <EditorProvider>
        <PresetProvider>
            <NotificacaoProvider>
                {children}
            </NotificacaoProvider>
        </PresetProvider>
    </EditorProvider>
)