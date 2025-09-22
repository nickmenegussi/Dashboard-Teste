import { useEffect, useState } from 'react'
import api from '../../services/api'
import DataTable from '../../components/DataTable'
import Button from '../../components/ui/Button'
import Input, { Label } from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'

export default function UsersList(){
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [form, setForm] = useState(null)

  async function load(){
    const res = await api.get('/users?search='+encodeURIComponent(q))
    setItems(res.data.data.items)
  }
  useEffect(()=>{ load() }, [q])

  function startNew(){ setForm({ name:'', email:'', role:'staff' }) }
  function startEdit(row){ setForm({...row}) }

  async function save(){
    if (form.id) await api.put('/users/'+form.id, form)
    else await api.post('/users', form)
    setForm(null); load()
  }
  async function remove(row){ if(confirm('Excluir?')){ await api.delete('/users/'+row.id); load() } }

  return (
    <div className="space-y-3">
      <div className="toolbar">
        <Input className="max-w-sm" placeholder="Buscar usuários..." value={q} onChange={e=>setQ(e.target.value)} />
        <Button onClick={startNew}>Novo Usuário</Button>
      </div>
      <DataTable
        columns={[
          { key:'name', label:'Nome' },
          { key:'email', label:'E-mail' },
          { key:'role', label:'Função' },
        ]}
        rows={items}
        onEdit={startEdit}
        onDelete={remove}
      />
      <Modal open={!!form} onClose={()=>setForm(null)} title={form?.id ? 'Editar Usuário' : 'Novo Usuário'} footer={<>
        <Button onClick={save}>Salvar</Button>
        <Button variant="outline" onClick={()=>setForm(null)}>Cancelar</Button>
      </>}>
        {form && (
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <Label>Nome</Label>
              <Input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
            </div>
            <div>
              <Label>E-mail</Label>
              <Input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
            </div>
            <div>
              <Label>Função</Label>
              <select className="input" value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
                <option value="admin">Admin</option>
                <option value="staff">Staff</option>
              </select>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
