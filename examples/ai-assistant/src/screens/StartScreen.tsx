// Экран 5 «Начало чата» (Figma 212:23036)
import * as Steppe from '../steppe' // легаси-ДС Steppe: статус-бар в макете из Steppe
import { useState } from 'react'
import { ChipGroup, NavBar } from '../components'
import { Composer, Mascot } from '../local/Chat'
import { HistoryIcon } from '../local/icons'
import { navTitleStart, quickPrompts } from '../data'

export default function StartScreen({ onAsk }: { onAsk: (q: string) => void }) {
  const [text, setText] = useState('')
  return (
    <div className="ai-screen">
      <div className="ai-top">
        <Steppe.StatusBar />
        {/* ★ NavBar из кита: System=Android, isTitle=Title, hasLeftSlot, hasRightSlot */}
        <NavBar platform="android" title={navTitleStart} left="back" right={<HistoryIcon />} />
      </div>
      <div className="ai-body" style={{ padding: 0 }}>
        <div className="ai-hello">
          <Mascot />
          <div><h1>Ваша ласточка ждёт вас</h1><p style={{ marginTop: 8 }}>Помогу подобрать авто, что ищем?</p></div>
        </div>
        <div className="ai-suggest">
          <h3>Вас может заинтересовать</h3>
          {/* ★ Chip ×N из кита → ChipGroup: XS, scroll, тап без выбора (быстрые ответы) */}
          <ChipGroup size="xs" layout="scroll" padded selection="none" items={quickPrompts.map((l) => ({ label: l }))} onChipClick={(l) => onAsk(l)} />
        </div>
      </div>
      {/* ★ Input из кита (S, без подписи) внутри локальной панели ввода */}
      <Composer value={text} onChange={setText} onSend={() => onAsk(text)} />
    </div>
  )
}
