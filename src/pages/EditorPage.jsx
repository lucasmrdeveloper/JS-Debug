import Intro from "../layouts/Intro/Intro"
import LogTemplates from "../features/logTemplates/components/LogTemplates"
import GeneratePresetForm from "../features/aiLogGenerator/components/GeneratePreset"
import Editor from "../features/editor/components/Editor"
import ColunaDireita from "../layouts/ColunaDireita/ColunaDireita"

const EditorPage = () => (
    <>
        <Intro />
        <LogTemplates />
        <GeneratePresetForm />

        <main className="editor-layout">
          <Editor />
          <ColunaDireita />
        </main>
    </>
)

export default EditorPage
