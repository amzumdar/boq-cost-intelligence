import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import axios from 'axios'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get(`${API_URL}/api/demo`)
      .then(res => { setData(res.data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-slate-600">Loading BOQ dashboard...</div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-red-600">Error: {error}</div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-slate-900">BOQ Cost Intelligence</h1>
        <p className="text-sm text-slate-500">Real-time cost benchmarking & margin analytics</p>
      </div>

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Project Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Active Project</div>
          <h2 className="text-xl font-bold text-slate-900">{data.project_name}</h2>
          <p className="text-sm text-slate-500 mt-1">
            {data.city} · Contract Value: ₹{data.contract_value_cr} Cr · Planned Margin: {data.planned_margin_pct}%
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.kpis.map((kpi, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">{kpi.label}</div>
              <div className="mt-2 text-3xl font-bold text-slate-900">
                {kpi.unit === 'INR' && '₹'}{kpi.value.toLocaleString()}{kpi.unit === 'Cr' && ' Cr'}
              </div>
              <div className="text-xs text-slate-500 mt-1">{kpi.unit}</div>
            </div>
          ))}
        </div>

        {/* Top Variance Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Top Cost Overrun Items (Variance %)</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={data.top_variance_items} margin={{ top: 20, right: 20, bottom: 60, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="item" angle={-25} textAnchor="end" height={80} fontSize={11} />
              <YAxis label={{ value: 'Variance %', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Bar dataKey="variance_pct">
                {data.top_variance_items.map((_, i) => <Cell key={i} fill="#DC2626" />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Details Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Variance Details</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2">Item</th>
                <th className="text-right">Variance %</th>
                <th className="text-right">Impact ₹Cr</th>
              </tr>
            </thead>
            <tbody>
              {data.top_variance_items.map((item, i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="py-3 font-medium text-slate-900">{item.item}</td>
                  <td className="text-right text-red-600 font-semibold">+{item.variance_pct}%</td>
                  <td className="text-right font-mono">₹{item.impact_cr} Cr</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)