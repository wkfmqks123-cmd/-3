import React, { useState } from 'react'
import { loadStore, saveStore, clearStore } from '../utils/storage.js'

function parseList(txt) {
  if (!txt) return []
  try { if (txt.trim().startsWith('[')) return JSON.parse(txt) } catch {}
  return txt.split(/[^0-9.+-eE]+/).map(s=>s.trim()).filter(Boolean).map(Number).filter(n=>Number.isFinite(n))
}

export default function DataEditor({ onApplied }) {
  const store = loadStore()
  const [tariffs, setTariffs] = useState(store.tariffs || { electricity:'', water:'', lpg:'', ln2:'' })
  const [elecD, setElecD] = useState(store.usage.elec?.daily?.join(', ') || '')
  const [elecM, setElecM] = useState(store.usage.elec?.monthly?.join(', ') || '')
  const [waterD, setWaterD] = useState(store.usage.water?.daily?.join(', ') || '')
  const [waterM, setWaterM] = useState(store.usage.water?.monthly?.join(', ') || '')
  const [lpgD, setLpgD] = useState(store.usage.lpg?.daily?.join(', ') || '')
  const [lpgM, setLpgM] = useState(store.usage.lpg?.monthly?.join(', ') || '')
  const [ln2D, setLn2D] = useState(store.usage.ln2?.daily?.join(', ') || '')
  const [ln2M, setLn2M] = useState(store.usage.ln2?.monthly?.join(', ') || '')

  const apply = () => {
    const next = loadStore()
    const t = Object.fromEntries(Object.entries(tariffs).map(([k,v]) => [k, v===''? null : Number(v)]))
    next.tariffs = Object.values(t).every(v => v===null) ? null : t
    function pack(d,m){ const dd=parseList(d), mm=parseList(m); return (!dd.length&&!mm.length)?null:{ daily:dd, monthly:mm } }
    next.usage.elec = pack(elecD, elecM)
    next.usage.water = pack(waterD, waterM)
    next.usage.lpg = pack(lpgD, lpgM)
    next.usage.ln2 = pack(ln2D, ln2M)
    saveStore(next); onApplied?.(); alert('입력 데이터 저장/적용 완료');
  }
  const wipe = () => { clearStore(); onApplied?.(); alert('저장값 초기화 완료') }

  return (
    <div className="grid">
      <div className="card" style={{gridColumn:'span 12'}}>
        <h3 style={{marginTop:0}}>요금 단가 (선택)</h3>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12}}>
          <label className="kpi"><span className="label">전기 (KRW/kWh)</span><input className="input" value={tariffs.electricity} onChange={e=>setTariffs({...tariffs,electricity:e.target.value})} /></label>
          <label className="kpi"><span className="label">수도 (KRW/m³)</span><input className="input" value={tariffs.water} onChange={e=>setTariffs({...tariffs,water:e.target.value})} /></label>
          <label className="kpi"><span className="label">LPG (KRW/kg)</span><input className="input" value={tariffs.lpg} onChange={e=>setTariffs({...tariffs,lpg:e.target.value})} /></label>
          <label className="kpi"><span className="label">LN2 (KRW/kg)</span><input className="input" value={tariffs.ln2} onChange={e=>setTariffs({...tariffs,ln2:e.target.value})} /></label>
        </div>
      </div>

      <div className="card" style={{gridColumn:'span 6'}}>
        <h3 style={{marginTop:0}}>전기 사용량</h3>
        <div className="kpi"><span className="label">이번달 일일 (CSV/JSON)</span><textarea className="input" rows={6} value={elecD} onChange={e=>setElecD(e.target.value)} /></div>
        <div className="kpi" style={{marginTop:8}}><span className="label">올해 월별 (CSV/JSON)</span><textarea className="input" rows={6} value={elecM} onChange={e=>setElecM(e.target.value)} /></div>
      </div>
      <div className="card" style={{gridColumn:'span 6'}}>
        <h3 style={{marginTop:0}}>수도 사용량</h3>
        <div className="kpi"><span className="label">이번달 일일</span><textarea className="input" rows={6} value={waterD} onChange={e=>setWaterD(e.target.value)} /></div>
        <div className="kpi" style={{marginTop:8}}><span className="label">올해 월별</span><textarea className="input" rows={6} value={waterM} onChange={e=>setWaterM(e.target.value)} /></div>
      </div>

      <div className="card" style={{gridColumn:'span 6'}}>
        <h3 style={{marginTop:0}}>가스 - LPG</h3>
        <div className="kpi"><span className="label">이번달 일일 (kg)</span><textarea className="input" rows={6} value={lpgD} onChange={e=>setLpgD(e.target.value)} /></div>
        <div className="kpi" style={{marginTop:8}}><span className="label">올해 월별 (kg)</span><textarea className="input" rows={6} value={lpgM} onChange={e=>setLpgM(e.target.value)} /></div>
      </div>
      <div className="card" style={{gridColumn:'span 6'}}>
        <h3 style={{marginTop:0}}>가스 - LN2</h3>
        <div className="kpi"><span className="label">이번달 일일 (kg)</span><textarea className="input" rows={6} value={ln2D} onChange={e=>setLn2D(e.target.value)} /></div>
        <div className="kpi" style={{marginTop:8}}><span className="label">올해 월별 (kg)</span><textarea className="input" rows={6} value={ln2M} onChange={e=>setLn2M(e.target.value)} /></div>
      </div>

      <div style={{display:'flex', gap:8, gridColumn:'span 12'}}>
        <button className="btn" onClick={apply}>저장/적용</button>
        <button className="btn ghost" onClick={wipe}>모든 입력 초기화</button>
      </div>
    </div>
  )
}
