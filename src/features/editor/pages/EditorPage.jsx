import Presets from "../../presets/components/Presets"
import GeneratePresetForm from "../../presets/components/GeneratePreset"
import Editor from "../components/Editor"
import ColunaDireita from "../../../layouts/ColunaDireita/ColunaDireita"

const EditorPage = () => (
    <>
        <Presets />
        <GeneratePresetForm />

        <main className="editor-layout">
          <Editor />
          <ColunaDireita />
        </main>
    </>
)

export default EditorPage