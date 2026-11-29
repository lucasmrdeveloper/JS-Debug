import { useContext } from 'react'

import EditorPage from '../features/editor/pages/EditorPage'
import Notificacao from '../shared/components/Notificacao'

import "./styles/reset.css"
import "./styles/base.css"
import "./styles/App.css"

import { NotificacaoContext } from '../context/NotificacaoContext'

const App = () => {
  const { notificacao } = useContext(NotificacaoContext)

  return (
    <>
      {notificacao && (<Notificacao texto={notificacao}/>)}
      
      <EditorPage />
    </>
  )
}

export default App
