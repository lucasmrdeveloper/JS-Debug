import { EditorProvider } from "../../context/EditorContext"
import { SavedLogsProvider } from "../../context/SavedLogsContext"
import { NotificationProvider } from "../../context/NotificationContext"

export const AppProviders = ({ children }) => (
    <EditorProvider>
        <SavedLogsProvider>
            <NotificationProvider>
                {children}
            </NotificationProvider>
        </SavedLogsProvider>
    </EditorProvider>
)