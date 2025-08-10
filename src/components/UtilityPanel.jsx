import React, { useMemo } from 'react'
import Sparkline from './Sparkline.jsx'
import { groupBySeason, averageYear, projectMonthToDate, projectYearToDate, estimateCost, co2FromUsage, fmt0, fmt1, krw } from '../utils/calc.js'
export default function UtilityPanel({ unit, daily, monthly, price, kindForCO2 }) {
  const seasons = useMemo(()=>{
    const y = new Date().getFullYear()
    const rec = monthly.map((v,i)=>({ date: new Date(y,i,1).toISOString(), value:v }))
    return groupBySeason(rec)
  }, [monthly])
  const yearAvg = useMemo(()=>averageYear(monthly.map((v,i)=>({ date:new Date(new Date().getFullYear(),i,1), value:v }))),[monthly])
  const m = useMemo(()=>projectMonthToDate(daily),[daily])
  const y = useMemo(()=>projectYearToDate(monthly),[monthly])
  const mCost = estimateCost(m.forecast, price), yCost = estimateCost(y.forecast, price)
  const mCO2 = co2FromUsage(kindForCO2, m.forecast), yCO2 = co2FromUsage(kindForCO2, y.forecast)

  return (
    <div className="grid">
      <div className="card" style={{gridColumn:'span 12'}}>
        <div style={{display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:12}}>
          <div className="kpi"><div className="label">이번년도 평균</div><div className="big">{fmt1(yearAvg)} {unit}</div></div>
          <div className="kpi"><div className="label">봄 평균</div><div className="big">{fmt1(seasons['봄'])} {unit}</div></div>
          <div className="kpi"><div className="label">여름 평균</div><div className="big">{fmt1(seasons['여름'])} {unit}</div></div>
          <div className="kpi"><div className="label">가을 평균</div><div className="big">{fmt1(seasons['가을'])} {unit}</div></div>
          <div className="kpi"><div className="label">겨울 평균</div><div className="big">{fmt1(seasons['겨울'])} {unit}</div></div>
        </div>
      </div>
      <div className="card" style={{gridColumn:'span 6'}}>
        <h3>이번달 예상 사용량 & 금액</h3>
        <div className="kpi"><div className="label">예상 사용량</div><div className="big">{fmt0(m.forecast)} {unit}</div></div>
        <div className="kpi"><div className="label">예상 금액</div><div className="big">{krw(mCost)}</div></div>
        <div className="muted" style={{marginTop:6}}>누적 {fmt0(m.used)} {unit} 기준 추정</div>
        <div style={{marginTop:10}}><Sparkline values={daily} /></div>
      </div>
      <div className="card" style={{gridColumn:'span 6'}}>
        <h3>이번년도 예상 사용량 & 금액</h3>
        <div className="kpi"><div className="label">예상 사용량</div><div className="big">{fmt0(y.forecast)} {unit}</div></div>
        <div className="kpi"><div className="label">예상 금액</div><div className="big">{krw(yCost)}</div></div>
        <div className="muted" style={{marginTop:6}}>1~현재월 평균 기반</div>
        <div style={{marginTop:10}}><Sparkline values={monthly} /></div>
      </div>
      <div className="card" style={{gridColumn:'span 12'}}>
        <h3>CO₂ 배출량 추정</h3>
        <div style={{display:'flex',gap:16, flexWrap:'wrap'}}>
          <div className="kpi"><div className="label">월간 CO₂</div><div className="big">{fmt0(mCO2)} kg</div></div>
          <div className="kpi"><div className="label">연간 CO₂</div><div className="big">{fmt0(yCO2)} kg</div></div>
          <div className="muted">계수는 설정에서 조정 가능</div>
        </div>
      </div>
    </div>
  )
}
