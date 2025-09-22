import EmptyState from './ui/EmptyState'

export default function DataTable({ columns, rows, onEdit, onDelete }){
  if (!rows?.length) {
    return <EmptyState title="Sem registros" subtitle="Adicione um novo para começar." />
  }
  return (
    <div className="card overflow-x-auto">
      <table className="table">
        <thead>
          <tr>{columns.map(c => <th key={c.key} className="th">{c.label}</th>)}
              <th className="th">Ações</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
              {columns.map(c => <td key={c.key} className="td">{r[c.key]}</td>)}
              <td className="td whitespace-nowrap">
                <div className="flex gap-2">
                  <button className="btn-outline" onClick={()=>onEdit?.(r)}>Editar</button>
                  <button className="btn-ghost" onClick={()=>onDelete?.(r)}>Excluir</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
