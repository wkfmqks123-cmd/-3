export const K_CO2 = {
  electricity: 0.45, // kg CO2 per kWh (placeholder)
  lpg: 3.0,          // kg CO2 per kg LPG (approx placeholder)
  ln2: 0.0           // usage stage; set if including production
};

export function seasonOf(date = new Date()) {
  const m = date.getMonth()+1;
  if ([3,4,5].includes(m)) return '봄';
  if ([6,7,8].includes(m)) return '여름';
  if ([9,10,11].includes(m)) return '가을';
  return '겨울';
}

export function groupBySeason(records) {
  const g = { '봄':[], '여름':[], '가을':[], '겨울':[] };
  for (const r of records) { g[seasonOf(new Date(r.date))].push(r.value) }
  const avg = arr => arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : 0;
  return { 봄:avg(g['봄']), 여름:avg(g['여름']), 가을:avg(g['가을']), 겨울:avg(g['겨울']) };
}

export function averageYear(records, year = new Date().getFullYear()) {
  const arr = records.filter(r => new Date(r.date).getFullYear() === year).map(r => r.value);
  return arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : 0;
}

export function projectMonthToDate(dailyUsage) {
  const now = new Date();
  const day = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth()+1, 0).getDate();
  const used = dailyUsage.slice(0, day).reduce((a,b)=>a+b,0);
  const avg = day ? used/day : 0;
  return { used, forecast: avg * daysInMonth };
}

export function projectYearToDate(monthlyUsage) {
  const now = new Date(); const m = now.getMonth();
  const used = monthlyUsage.slice(0, m+1).reduce((a,b)=>a+b,0);
  const avg = (m+1) ? used/(m+1) : 0;
  return { used, forecast: avg * 12 };
}

export const estimateCost = (qty, unitPrice) => qty * unitPrice;
export const co2FromUsage = (kind, amount) => (K_CO2[kind] ?? 0) * amount;

export const fmt0 = n => new Intl.NumberFormat().format(Math.round(n));
export const fmt1 = n => new Intl.NumberFormat().format(Math.round(n*10)/10);
export const krw = n => new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW', maximumFractionDigits: 0 }).format(n);
