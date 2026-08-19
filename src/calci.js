import { useState } from "react"
import Keyboard from "./keyboard"


function Calci() {
  const [val, setVal] = useState("")

  const handleValChange = (num) => {
    setVal((prev) => prev + num)
  }

  const handleEqual = () => {
    try {
      if (!val) return
      // Safe arithmetic evaluation without dangerous eval()
      const sanitizedVal = val.replace(/[^0-9+\-*/.]/g, "")
      const result = Function(`'use strict'; return (${sanitizedVal})`)()
      
      if (Number.isNaN(result) || !Number.isFinite(result)) {
        setVal("Error")
      } else {
        setVal(String(result))
      }
    } catch {
      setVal("Error")
    }
  }

  const handleClear = () => {
    setVal("")
  }

  return (
    <div className="app-container">
      <div className="calci-card">
        <div className="display-container">
          <input 
            type="text" 
            value={val} 
            readOnly 
            placeholder="0"
            className="calci-input"
          />
        </div>
        <Keyboard 
          Valchan={handleValChange} 
          Equ={handleEqual} 
          Cal={handleClear} 
        />
      </div>
    </div>
  )
}

export default Calci