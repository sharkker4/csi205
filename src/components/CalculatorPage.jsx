import React, { useState } from 'react'
import Adder from '../assets/components/Adder'
import Timer from '../assets/components/Timer'
import Tempareture from '../assets/components/Tempareture'
import './CalculatorPage.css'

const CalculatorPage = () => {
  // lift a/b state so top widget can display the sum
  const [a, setA] = useState(5)
  const [b, setB] = useState(10)

  const sum = (() => {
    const nA = Number(a)
    const nB = Number(b)
    if (Number.isFinite(nA) && Number.isFinite(nB)) return nA + nB
    return ''
  })()

  return (
    <div>
      {/* framed layout containing three columns */}
      <div className="frame">
        <div className="three-column-layout">

          <div className="card-large left-card">
            <div className="card-header">Adder</div>
            <Adder a={a} b={b} setA={setA} setB={setB} />
          </div>

          <div className="center-stack">
            <div className="widget small top-widget">
              <div className="widget-header">asd</div>
              <div className="widget-body">
                <div className="widget-value">{sum}</div>
              </div>
            </div>

            <div className="card-large center-card center-timer">
              <div className="card-header">Timer</div>
              <Timer />
            </div>
          </div>

          <div className="card-large right-card">
            <div className="card-header">Temperatures</div>
            <Tempareture />
          </div>

        </div>
      </div>

      <h1 className="student-big text-center mt-3">67176392 นายศุภกิจ แสงสุรีย์กุลกิจ</h1>
    </div>
  )
}

export default CalculatorPage
