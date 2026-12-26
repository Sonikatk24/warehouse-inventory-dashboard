import { useEffect, useState } from 'react'
import { groupBy, total } from './logic.js'
import { config } from './config.js'

function load() {
  try { return JSON.parse(localStorage.getItem(config.title)) || config.rows } catch { return config.rows }
}

export default function App() {
  const [rows, setRows] = useState(load)
  const [tab, setTab] = useState(0)
  const [form, setForm] = useState({ a: '', b: '', value: '' })
  useEffect(() => { try { localStorage.setItem(config.title, JSON.stringify(rows)) } catch {} }, [rows])

  const key = tab === 0 ? 'a' : 'b'
  const groups = groupBy(rows, key)
  const max = Math.max(1, ...groups.map(g => g[1]))
  const add = () => {
    if (!form.a.trim() || !form.b.trim() || !(+form.value > 0)) return
    setRows([...rows, { a: form.a.trim(), b: form.b.trim(), value: +form.value }])
    setForm({ a: '', b: '', value: '' })
  }

  return (
    <main>
      <h1>{config.title}</h1>
      <nav>{config.tabs.map((t, i) => <button key={t} className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>{t}</button>)}</nav>
      <section className="cards">
        <div>Total {config.measure}<b>{total(rows)}</b></div>
        <div>Records<b>{rows.length}</b></div>
        <div>Top {config.dims[tab]}<b>{groups[0]?.[0] || 'None'}</b></div>
      </section>
      <h2>{config.measure} by {config.dims[tab]}</h2>
      {groups.map(([name, v]) => <div className="bar" key={name}><span>{name}</span><i style={{ width: `${v / max * 60}%` }} /><em>{v}</em></div>)}
      <h2>Add a record</h2>
      {['a', 'b', 'value'].map((f, i) => <input key={f} type={i === 2 ? 'number' : 'text'} placeholder={[...config.dims, config.measure][i]} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} />)}
      <button onClick={add}>Add</button>
      <table><thead><tr>{[...config.dims, config.measure].map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}><td>{r.a}</td><td>{r.b}</td><td>{r.value}</td></tr>)}</tbody></table>
    </main>
  )
}
