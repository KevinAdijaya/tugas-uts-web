export default function QuantityControl({ quantity, onIncrease, onDecrease, size = 'md' }) {
  const sizes = {
    sm: {
      btn: 'w-7 h-7',
      icon: 'text-[16px]',
      text: 'text-sm w-7',
    },
    md: {
      btn: 'w-9 h-9',
      icon: 'text-[20px]',
      text: 'text-base w-9',
    },
    lg: {
      btn: 'w-11 h-11',
      icon: 'text-[22px]',
      text: 'text-lg w-11',
    },
  }
  const s = sizes[size]

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={onDecrease}
        className={`${s.btn} flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high active:scale-90 transition-all`}
      >
        <span className={`material-symbols-outlined ${s.icon} text-on-surface-variant`}>remove</span>
      </button>
      <span className={`${s.text} text-center font-bold text-on-surface select-none`}>{quantity}</span>
      <button
        onClick={onIncrease}
        className={`${s.btn} flex items-center justify-center rounded-full bg-primary-container hover:bg-primary active:scale-90 transition-all`}
      >
        <span className={`material-symbols-outlined ${s.icon} text-on-primary`}>add</span>
      </button>
    </div>
  )
}
