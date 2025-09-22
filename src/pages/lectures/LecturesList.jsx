import { useEffect, useState } from 'react'
import api from '../../services/api'
import DataTable from '../../components/DataTable'
import Button from '../../components/ui/Button'
import Input, { Label } from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'

export default function LecturesList(){
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [form, setForm] = useState(null)

  async function load(){
    const res = await api.get('/lectures?search='+encodeURIComponent(q))
    setItems(res.data.data.items)
  }
  useEffect(()=>{ load() }, [q])

  function startNew(){ setForm({ title:'', description:'', date:'', time:'', speaker:'', capacity:50 }) }
  function startEdit(row){ setForm({...row}) }

  async function save(){
    if (form.id) await api.put('/lectures/'+form.id, form)
    else await api.post('/lectures', form)
    setForm(null); load()
  }
  async function remove(row){ if(confirm('Excluir?')){ await api.delete('/lectures/'+row.id); load() } }

  return (
    <div className="space-y-3">
      <div className="toolbar">
        <div className="flex items-center gap-2">
          <Input className="max-w-sm" placeholder="Buscar palestras..." value={q} onChange={e=>setQ(e.target.value)} />
        </div>
        <Button onClick={startNew}>Nova Palestra</Button>
      </div>
      <DataTable
        columns={[
          { key:'title', label:'Título' },
          { key:'speaker', label:'Palestrante' },
          { key:'date', label:'Data' },
          { key:'time', label:'Hora' },
          { key:'capacity', label:'Capacidade' },
        ]}
        rows={items}
        onEdit={startEdit}
        onDelete={remove}
      />
      <Modal open={!!form} onClose={()=>setForm(null)} title={form?.id ? 'Editar Palestra' : 'Nova Palestra'} footer={<>
        <Button onClick={save}>Salvar</Button>
        <Button variant="outline" onClick={()=>setForm(null)}>Cancelar</Button>
      </>}>
        {form && (
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="t">Título</Label>
              <Input id="t" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
            </div>
            <div>
              <Label htmlFor="s">Palestrante</Label>
              <Input id="s" value={form.speaker} onChange={e=>setForm({...form, speaker:e.target.value})} />
            </div>
            <div>
              <Label htmlFor="d">Data</Label>
              <Input id="d" type="date" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} />
            </div>
            <div>
              <Label htmlFor="h">Hora</Label>
              <Input id="h" type="time" value={form.time} onChange={e=>setForm({...form, time:e.target.value})} />
            </div>
            <div>
              <Label htmlFor="c">Capacidade</Label>
              <Input id="c" type="number" value={form.capacity} onChange={e=>setForm({...form, capacity:Number(e.target.value)})} />
            </div>
            <div className="md:col-span-2">
              <Label>Descrição</Label>
              <textarea className="input" rows="3" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
