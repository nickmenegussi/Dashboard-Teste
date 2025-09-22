import { useEffect, useState } from 'react'
import api from '../../services/api'
import DataTable from '../../components/DataTable'
import Button from '../../components/ui/Button'
import Input, { Label } from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'

export default function LibraryList(){
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [form, setForm] = useState(null)

  async function load(){
    const res = await api.get('/library?search='+encodeURIComponent(q))
    setItems(res.data.data.items)
  }
  useEffect(()=>{ load() }, [q])

  function startNew(){ setForm({ title:'', type:'pdf', url:'', category:'', tags:'' }) }
  function startEdit(row){ setForm({...row, tags:(row.tags||[]).join(', ')}) }

  async function save(){
    const payload = { ...form, tags: (form.tags||'').split(',').map(s=>s.trim()).filter(Boolean) }
    if (form.id) await api.put('/library/'+form.id, payload)
    else await api.post('/library', payload)
    setForm(null); load()
  }
  async function remove(row){ if(confirm('Excluir?')){ await api.delete('/library/'+row.id); load() } }

  return (
    <div className="space-y-3">
      <div className="toolbar">
        <Input className="max-w-sm" placeholder="Buscar materiais..." value={q} onChange={e=>setQ(e.target.value)} />
        <Button onClick={startNew}>Novo Material</Button>
      </div>
      <DataTable
        columns={[
          { key:'title', label:'Título' },
          { key:'type', label:'Tipo' },
          { key:'category', label:'Categoria' },
        ]}
        rows={items}
        onEdit={startEdit}
        onDelete={remove}
      />
      <Modal open={!!form} onClose={()=>setForm(null)} title={form?.id ? 'Editar Material' : 'Novo Material'} footer={<>
        <Button onClick={save}>Salvar</Button>
        <Button variant="outline" onClick={()=>setForm(null)}>Cancelar</Button>
      </>}>
        {form && (
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <Label>Título</Label>
              <Input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
            </div>
            <div>
              <Label>Tipo</Label>
              <select className="input" value={form.type} onChange={e=>setForm({...form, type:e.target.value})}>
                <option value="pdf">PDF</option>
                <option value="link">Link</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <Label>URL</Label>
              <Input value={form.url} onChange={e=>setForm({...form, url:e.target.value})} />
            </div>
            <div>
              <Label>Categoria</Label>
              <Input value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
            </div>
            <div className="md:col-span-2">
              <Label>Tags (vírgulas)</Label>
              <Input value={form.tags} onChange={e=>setForm({...form, tags:e.target.value})} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
