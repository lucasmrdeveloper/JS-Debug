import Preview from "../../features/preview/components/Preview"
import GeneratedCode from "../../features/generatedCode/components/GeneratedCode"
import SaveLogModal from "../../features/savedLogs/components/SaveLogModal"

import "./ColunaDireita.css"

const ColunaDireita = () => {
    return (
        <aside className="coluna__direita">
            <Preview />
            <GeneratedCode />
            <SaveLogModal />
        </aside>
    )   
}

export default ColunaDireita