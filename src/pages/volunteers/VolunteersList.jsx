import { useEffect, useState } from 'react'
import api from '../../services/api'
import DataTable from '../../components/DataTable'
import Button from '../../components/ui/Button'
import Input, { Label } from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'

export default function VolunteersList(){
  const [items, setItems] = useState([])
  const [form, setForm] = useState(null)

  async function load(){
    const res = await api.get('/volunteers')
    setItems(res.data.data.items)
  }
  useEffect(()=>{ load() }, [])

  function startNew(){ setForm({ role:'', description:'', slots:1, skills:'' }) }
  function startEdit(row){ setForm({...row, skills:(row.skills||[]).join(', ')}) }

  async function save(){
    const payload = { ...form, skills: (form.skills||'').split(',').map(s=>s.trim()).filter(Boolean) }
    if (form.id) await api.put('/volunteers/'+form.id, payload)
    else await api.post('/volunteers', payload)
    setForm(null); load()
  }
  async function remove(row){ if(confirm('Excluir?')){ await api.delete('/volunteers/'+row.id); load() } }

  return (
    <div className="space-y-3">
      <div className="toolbar">
        <div className="flex-1"></div>
        <Button onClick={startNew}>Nova Vaga</Button>
      </div>
      <DataTable
        columns={[
          { key:'role', label:'Papel' },
          { key:'description', label:'Descrição' },
          { key:'slots', label:'Vagas' },
          { key:'status', label:'Status' },
        ]}
        rows={items}
        onEdit={startEdit}
        onDelete={remove}
      />
      <Modal open={!!form} onClose={()=>setForm(null)} title={form?.id ? 'Editar Vaga' : 'Nova Vaga'} footer={<>
        <Button onClick={save}>Salvar</Button>
        <Button variant="outline" onClick={()=>setForm(null)}>Cancelar</Button>
      </>}>
        {form && (
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <Label>Papel</Label>
              <Input value={form.role} onChange={e=>setForm({...form, role:e.target.value})} />
            </div>
            <div>
              <Label>Vagas</Label>
              <Input type="number" value={form.slots} onChange={e=>setForm({...form, slots:Number(e.target.value)})} />
            </div>
            <div>
              <Label>Status</Label>
              <select className="input" value={form.status||'aberto'} onChange={e=>setForm({...form, status:e.target.value})}>
                <option value="aberto">Aberto</option>
                <option value="fechado">Fechado</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <Label>Descrição</Label>
              <textarea className="input" rows="3" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
            </div>
            <div className="md:col-span-2">
              <Label>Habilidades (vírgulas)</Label>
              <Input value={form.skills} onChange={e=>setForm({...form, skills:e.target.value})} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
