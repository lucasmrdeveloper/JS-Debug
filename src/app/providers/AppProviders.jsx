import { EditorProvider } from "../../context/EditorContext"
import { SavedLogsProvider } from "../../context/SavedLogsContext"
import { NotificacaoProvider} from "../../context/NotificacaoContext"

export const AppProviders = ({ children }) => (
    <EditorProvider>
        <SavedLogsProvider>
            <NotificacaoProvider>
                {children}
            </NotificacaoProvider>
        </SavedLogsProvider>
    </EditorProvider>
)