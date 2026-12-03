// Экраны 6 → 6.1 → 6.2 → 9 «Диалог с ИИ» (Figma 212:23749, 230:34087, 230:34522, 232:37318)
import * as Steppe from '../steppe' // легаси-ДС Steppe: статус-бар в макете из Steppe
import { useEffect, useRef, useState } from 'react'
import { Badge, Button, ChipGroup, NavBar } from '../components'
import { Composer, Photos, Thinking, UserBubble } from '../local/Chat'
import { HistoryIcon, NewChatIcon } from '../local/icons'
import { cities, clarifyText, followUps, results } from '../data'

type Phase = 'thinking1' | 'clarify' | 'thinking2' | 'result'

export default function ChatScreen({ question, onBack }: { question: string; onBack: () => void }) {
  const [phase, setPhase] = useState<Phase>('thinking1')
  const [city, setCity] = useState('')
  const [text, setText] = useState('')
  const body = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (phase === 'thinking1') { const t = setTimeout(() => setPhase('clarify'), 1500); return () => clearTimeout(t) }
    if (phase === 'thinking2') { const t = setTimeout(() => setPhase('result'), 1500); return () => clearTimeout(t) }
  }, [phase])
  useEffect(() => { body.current?.scrollTo({ top: 0 }) }, [phase])

  const answerCity = (c: string) => { if (!c.trim()) return; setCity(c.trim()); setText(''); setPhase('thinking2') }
  const busy = phase === 'thinking1' || phase === 'thinking2'

  return (
    <div className="ai-screen">
      <div className="ai-top">
        <Steppe.StatusBar />
        {/* ★ NavBar из кита: Android, заголовок = запрос, справа «новый чат» и «история» */}
        <NavBar platform="android" title={question} left="back" onLeft={onBack} right={<><NewChatIcon onClick={onBack} /><HistoryIcon /></>} />
      </div>
      <div className="ai-body" ref={body}>
        {phase !== 'result' ? (
          <>
            {/* ★ Badge из кита: «Сегодня» */}
            <div className="ai-date"><Badge label="Сегодня" size="m" pill /></div>
            <UserBubble text={question} />
            {phase === 'thinking1' ? <Thinking /> : (
              <>
                <p>{clarifyText}</p>
                {phase === 'clarify' ? (
                  <>
                    <p>Выберите или напишите</p>
                    {/* ★ Chip ×8 из кита → ChipGroup XS, перенос, тап без выбора */}
                    <ChipGroup size="xs" selection="none" items={cities.map((l) => ({ label: l }))} onChipClick={answerCity} />
                  </>
                ) : null}
              </>
            )}
            {phase === 'thinking2' ? <><UserBubble text={city} /><Thinking /></> : null}
          </>
        ) : (
          <>
            <UserBubble text={city} />
            <p>{question} в {city === 'Алматы' ? 'Алматы' : city}:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {results.map((r) => (
                <div className="ai-card" key={r.model}>
                  <div className="ai-card__title">{r.model}</div>
                  <Photos hue={r.hue} />
                  <div className="ai-card__text">{r.text}</div>
                  <div className="ai-card__price"><b>{r.price}</b><span>{r.count}</span></div>
                  {/* ⚠ В макете устаревший Button (2862c6eb…, deprecated) → рисуем актуальный Button M; в макете заменить */}
                  <Button size="m" label="Смотреть объявления" fill />
                </div>
              ))}
            </div>
            {/* ★ Chip ×3 с иконкой из кита */}
            <ChipGroup size="xs" selection="none" items={followUps.map((l) => ({ label: l, icon: 'placeholder' }))} />
          </>
        )}
      </div>
      {/* ★ Input из кита (S) в локальной панели; при «размышляю» — кнопка стоп */}
      <Composer value={text} onChange={setText} busy={busy} onStop={() => setPhase(phase === 'thinking1' ? 'clarify' : 'result')}
        onSend={() => (phase === 'clarify' ? answerCity(text) : setText(''))} />
    </div>
  )
}
