import React from "react"

function Keyboard({ Valchan, Equ, Cal }) {
  const buttons = [
    [
      { label: "7", action: () => Valchan("7"), type: "num" },
      { label: "8", action: () => Valchan("8"), type: "num" },
      { label: "9", action: () => Valchan("9"), type: "num" },
      { label: "÷", action: () => Valchan("/"), type: "operator" },
    ],
    [
      { label: "4", action: () => Valchan("4"), type: "num" },
      { label: "5", action: () => Valchan("5"), type: "num" },
      { label: "6", action: () => Valchan("6"), type: "num" },
      { label: "×", action: () => Valchan("*"), type: "operator" },
    ],
    [
      { label: "1", action: () => Valchan("1"), type: "num" },
      { label: "2", action: () => Valchan("2"), type: "num" },
      { label: "3", action: () => Valchan("3"), type: "num" },
      { label: "−", action: () => Valchan("-"), type: "operator" },
    ],
    [
      { label: "0", action: () => Valchan("0"), type: "num" },
      { label: "=", action: () => Equ(), type: "equal" },
      { label: "C", action: () => Cal(), type: "clear" },
      { label: "+", action: () => Valchan("+"), type: "operator" },
    ],
  ]

  return (
    <div className="keyboard-grid">
      {buttons.map((row, rowIndex) => (
        <div key={`row-${rowIndex}`} className="keyboard-row">
          {row.map((btn, btnIndex) => (
            <button
              key={`btn-${rowIndex}-${btnIndex}`}
              onClick={btn.action}
              className={`neu-btn btn-${btn.type}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
export default Keyboard