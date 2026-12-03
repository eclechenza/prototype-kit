// Иконки из макета, которых нет в упрощённом наборе кита
export function HistoryIcon() {
  return (
    <button className="kds-nav__icon" aria-label="История чатов">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" /><path d="M3 4v4h4" /><path d="M12 8v4l3 2" /></svg>
    </button>
  )
}
export function NewChatIcon({ onClick }: { onClick?: () => void }) {
  return (
    <button className="kds-nav__icon" aria-label="Новый чат" onClick={onClick}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></svg>
    </button>
  )
}
