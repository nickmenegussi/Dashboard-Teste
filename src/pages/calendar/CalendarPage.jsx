import { useEffect, useState } from 'react'
import api from '../../services/api'

export default function CalendarPage(){
  const [items, setItems] = useState([])
  const [form, setForm] = useState(null)

  async function load(){
    const res = await api.get('/events')
    setItems(res.data.data.items)
  }
  useEffect(()=>{ load() }, [])

  function startNew(){ setForm({ title:'', start:'', end:'' }) }
  function startEdit(row){ setForm({...row}) }

  async function save(){
    if (form.id){ await api.put('/events/'+form.id, form) }
    else { await api.post('/events', form) }
    setForm(null); load()
  }
  async function remove(row){ if(confirm('Excluir?')){ await api.delete('/events/'+row.id); load() } }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <button className="btn" onClick={startNew}>Novo Evento</button>
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {items.map(ev => (
          <div key={ev.id} className="card p-3">
            <div className="font-semibold">{ev.title}</div>
            <div className="text-sm text-gray-500">{new Date(ev.start).toLocaleString()} — {new Date(ev.end).toLocaleString()}</div>
            <div className="mt-2 flex gap-2">
              <button className="btn-ghost" onClick={()=>startEdit(ev)}>Editar</button>
              <button className="btn-ghost" onClick={()=>remove(ev)}>Excluir</button>
            </div>
          </div>
        ))}
      </div>

      {form && (
        <div className="card p-4 space-y-3">
          <input className="input" placeholder="Título" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <div className="grid md:grid-cols-2 gap-3">
            <input className="input" type="datetime-local" value={form.start} onChange={e=>setForm({...form, start:e.target.value})} />
            <input className="input" type="datetime-local" value={form.end} onChange={e=>setForm({...form, end:e.target.value})} />
          </div>
          <div className="flex gap-2">
            <button className="btn" onClick={save}>Salvar</button>
            <button className="btn-ghost" onClick={()=>setForm(null)}>Cancelar</button>
          </div>
        </div>
      )}
    </div>
  )
}
