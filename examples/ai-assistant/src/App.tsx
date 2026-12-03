// Прототип «Kolesa AI — подбор авто»: сценарий «Диалог с ИИ» (экраны 5 → 6 → 6.1 → 6.2 → 9).
// #start — начало чата, #chat — диалог; #kit — витрина новой ДС, #kit-steppe — витрина Steppe.
import { useEffect, useState } from 'react'
import Showcase from './showcase/Showcase'
import './showcase/showcase.css'
import SteppeShowcase from './steppe/Showcase'
import './local/chat.css'
import StartScreen from './screens/StartScreen'
import ChatScreen from './screens/ChatScreen'

function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const [question, setQuestion] = useState('Седан до 7 млн ₸ для семьи')
  if (hash === '#kit') return <Showcase />
  if (hash === '#kit-steppe') return <SteppeShowcase />
  return (
    <div className="device">
      {hash.startsWith('#chat')
        ? <ChatScreen key={question} question={question} onBack={() => { window.location.hash = '#start' }} />
        : <StartScreen onAsk={(q) => { setQuestion(q); window.location.hash = '#chat' }} />}
    </div>
  )
}
