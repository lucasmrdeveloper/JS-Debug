import Preview from "../../features/preview/components/Preview"
import GeneratedCode from "../../features/generatedCode/components/GeneratedCode"
import Modal from "../../features/savedLogs/components/ModalPreset"

import "./ColunaDireita.css"

const ColunaDireita = () => {
    return (
        <aside className="coluna__direita">
            <Preview />
            <GeneratedCode />
            <Modal />
        </aside>
    )   
}

export default ColunaDireita