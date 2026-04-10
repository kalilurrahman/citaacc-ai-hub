import { useState } from 'react'
import SEO from '../../components/SEO'
import { Download, Trash2, Check, X } from 'lucide-react'
import type { Subscriber } from '../../types'

const INIT: Subscriber[] = [
  { id: '1', name: 'Arvind Krishnaswamy', email: 'arvind.k@tcs.com',    dept: 'CSE',  batch: '2008', subscribedAt: '2025-09-12T10:00:00Z' },
  { id: '2', name: 'Meena Subramanian',  email: 'meena.s@zoho.com',    dept: 'ECE',  batch: '2014', subscribedAt: '2025-10-01T08:00:00Z' },
  { id: '3', name: 'Ravi Shankar',       email: 'ravi@freshworks.com', dept: 'IT',   batch: '2011', subscribedAt: '2025-10-15T12:00:00Z' },
  { id: '4', name: 'Priya Chandran',     email: 'priyac@infosys.com',  dept: 'EEE',  batch: '2006', subscribedAt: '2025-11-03T09:00:00Z' },
]

export default function SubscriberManager() {
  const [subs, setSubs] = useState(INIT)
  const [delConfirm, setDelConfirm] = useState<string | null>(null)

  const exportCsv = () => {
    const header = 'Name,Email,Department,Batch,Subscribed\n'
    const rows = subs.map(s => `"${s.name}","${s.email}","${s.dept}","${s.batch}","${s.subscribedAt}"`).join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'citaacc-subscribers.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <SEO title="Subscribers — Admin" />
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-bold text-navy-900 dark:text-white text-2xl">Subscribers</h1>
            <p className="text-steel-500 text-sm mt-1">{subs.length} subscribers (sample data)</p>
          </div>
          <button id="admin-export-csv" onClick={exportCsv} className="btn btn-secondary px-4 py-2.5 rounded-xl">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>

        <div className="card bg-white dark:bg-navy-900 overflow-hidden">
          <div className="table-responsive">
            <table className="w-full" aria-label="Subscribers table">
              <thead>
                <tr className="border-b border-steel-100 dark:border-white/06">
                  {['Name', 'Email', 'Dept', 'Batch', 'Subscribed', ''].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-steel-500 dark:text-steel-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-steel-100 dark:divide-white/04">
                {subs.map(s => (
                  <tr key={s.id} className="hover:bg-steel-50 dark:hover:bg-white/02 transition-colors">
                    <td className="px-4 py-3 font-semibold text-navy-900 dark:text-white text-sm">{s.name}</td>
                    <td className="px-4 py-3 text-sm text-steel-500 dark:text-steel-400">{s.email}</td>
                    <td className="px-4 py-3"><span className="badge bg-teal-500/12 text-teal-600 dark:text-teal-400 text-xs">{s.dept}</span></td>
                    <td className="px-4 py-3 text-sm text-steel-500 dark:text-steel-400">{s.batch}</td>
                    <td className="px-4 py-3 text-sm text-steel-500 dark:text-steel-400 whitespace-nowrap">
                      {new Date(s.subscribedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                    <td className="px-4 py-3">
                      {delConfirm === s.id ? (
                        <div className="flex gap-1">
                          <button onClick={() => { setSubs(a => a.filter(x => x.id !== s.id)); setDelConfirm(null) }}
                            className="w-7 h-7 rounded flex items-center justify-center text-green-500 hover:bg-green-500/10">
                            <Check className="w-4 h-4" />
                          </button>
                          <button onClick={() => setDelConfirm(null)}
                            className="w-7 h-7 rounded flex items-center justify-center text-red-500 hover:bg-red-500/10">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button onClick={() => setDelConfirm(s.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-steel-400 hover:text-red-500 hover:bg-red-500/10 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
