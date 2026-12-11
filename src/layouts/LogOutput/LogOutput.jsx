import Preview from "../../features/preview/components/Preview"
import GeneratedCode from "../../features/generatedCode/components/GeneratedCode"
import SaveLogModal from "../../features/savedLogs/components/SaveLogModal"

import "./LogOutput.css"

const LogOutput = () => {
    return (
        <aside className="log-output">
            <Preview />
            <GeneratedCode />
            <SaveLogModal />
        </aside>
    )   
}

export default LogOutput