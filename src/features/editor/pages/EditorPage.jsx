import Presets from "../../presets/components/Presets"
import Editor from "../components/Editor"
import ColunaDireita from "../../../layouts/ColunaDireita/ColunaDireita"

const EditorPage = () => (
    <>
        <Presets />

        <main className="editor-layout">
          <Editor />
          <ColunaDireita />
        </main>
    </>
)

export default EditorPage