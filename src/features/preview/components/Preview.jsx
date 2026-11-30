import ConsolePreview from "../../../shared/components/ConsolePreview"

import "../styles/Preview.css"

const Preview = () => {
    return (
       <div className="preview">
            <div className="preview__itens">
                <div className="preview__janela">Console</div>

                <ConsolePreview />
            </div>
        </div> 
    )
}

export default Preview