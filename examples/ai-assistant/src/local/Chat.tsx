// Локальные элементы чата — их нет в ДС-ките (в макете это локальные компоненты файла).
import type { ReactNode } from 'react'
import { Input } from '../components'
import './chat.css'

/** Пузырь сообщения пользователя: action/secondary, радиусы 16/16/8/16, время справа */
export function UserBubble({ text, time = '21:51' }: { text: string; time?: string }) {
  return (
    <div className="ai-bubble-row">
      <div className="ai-bubble"><span className="ai-bubble__text">{text}</span><span className="ai-bubble__time">{time}</span></div>
    </div>
  )
}

/** Маскот Kolesa AI. Картинку из Figma перенести не удалось — заглушка (см. отчёт) */
export function Mascot({ size = 'l' }: { size?: 'l' | 's' }) {
  return <div className={`ai-mascot ai-mascot--${size}`} aria-label="Маскот Kolesa AI"><span>🚙</span><i>✦</i></div>
}

export function Thinking() {
  return <div className="ai-thinking"><Mascot size="s" /><span className="ai-thinking__text">Размышляю<span className="ai-dots" /></span></div>
}

/** Нижняя панель ввода: Input ДС (S, без подписи) + кнопка отправки/стопа */
export function Composer({ value, onChange, onSend, busy, onStop }: { value: string; onChange: (v: string) => void; onSend: () => void; busy?: boolean; onStop?: () => void }) {
  const action: ReactNode = busy
    ? <button className="ai-composer__btn" onClick={onStop} aria-label="Остановить"><span className="ai-stop" /></button>
    : value.trim()
      ? <button className="ai-composer__btn" onClick={onSend} aria-label="Отправить"><svg width="32" height="32" viewBox="0 0 24 24" fill="var(--colors-action-primary)"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" /></svg></button>
      : null
  return (
    <div className="ai-composer">
      <form className="ai-composer__row" onSubmit={(e) => { e.preventDefault(); if (value.trim()) onSend() }}>
        <div className="ai-composer__field"><Input size="s" placeholder="Написать сообщение" value={value} onChange={onChange} /></div>
        {action}
      </form>
      <div className="ai-homebar"><span /></div>
    </div>
  )
}

/** Карточка модели в ответе ИИ: заголовок, фото (заглушки), текст, цена, кнопка */
export function Photos({ hue }: { hue: number }) {
  return (
    <div className="ai-photos">
      {[0, 1, 2].map((i) => <div key={i} className="ai-photo" style={{ background: `linear-gradient(135deg, hsl(${hue + i * 12} 12% ${78 - i * 6}%), hsl(${hue + i * 12} 10% ${62 - i * 6}%))` }}>🚗</div>)}
    </div>
  )
}

export function AndroidStatusBar() {
  return <div className="ai-status"><span>12:30</span></div>
}
