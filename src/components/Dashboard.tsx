'use client'

import { useState } from 'react'

interface Calculation {
  id: string
  date: string
  clientName: string
  ltv: number
  valuation: number
  equityPercent: number
  commissionPercent: number
  notes: string
}

interface DashboardProps {
  items: Calculation[]
  loading: boolean
  searchQuery: string
  setSearchQuery: (q: string) => void
  sortBy: string
  setSortBy: (s: string) => void
  onDelete: (id: string) => void
  onClear: () => void
}

export function Dashboard({ items, loading, searchQuery, setSearchQuery, sortBy, setSortBy, onDelete, onClear }: DashboardProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      onDelete(id)
      setDeletingId(null)
    }, 200)
  }

  const totalCalculations = items.length
  const avgEquity = items.length > 0 ? (items.reduce((acc, item) => acc + item.equityPercent, 0) / items.length).toFixed(1) : '0'
  const totalPotentialSavings = items.reduce((acc, item) => {
    const equityCost = (item.equityPercent / 100) * item.valuation
    const commissionCost = (item.commissionPercent / 100) * item.ltv
    return acc + Math.max(0, equityCost - commissionCost)
  }, 0)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-white/5 rounded animate-pulse" />
        <div className="grid grid-cols-3 gap-4">
          {[1,2,3].map(i => (
            <div key={i} className="h-32 bg-[#141414] rounded-[20px] border border-white/[.08] animate-pulse" />
          ))}
        </div>
        <div className="h-96 bg-[#141414] rounded-[20px] border border-white/[.08] animate-pulse" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-white">Dashboard</h1>
        <button
          onClick={onClear}
          disabled={items.length === 0}
          className="h-9 px-4 bg-transparent border border-white/[.08] text-white text-[13px] font-medium rounded-full hover:bg-white/5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Clear History
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
          <div className="text-[13px] font-medium text-white/60 uppercase tracking-wider mb-2">Total Calculations</div>
          <div className="text-3xl font-semibold text-white tabular-nums">{totalCalculations}</div>
        </div>
        <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
          <div className="text-[13px] font-medium text-white/60 uppercase tracking-wider mb-2">Avg Equity Offered</div>
          <div className="text-3xl font-semibold text-white tabular-nums">{avgEquity}%</div>
        </div>
        <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
          <div className="text-[13px] font-medium text-white/60 uppercase tracking-wider mb-2">Potential Savings</div>
          <div className="text-3xl font-semibold text-[#30a46c] tabular-nums">${(totalPotentialSavings / 1000000).toFixed(1)}M</div>
          <div className="text-[11px] text-white/40 mt-1">vs giving equity</div>
        </div>
      </div>

      <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search calculations..."
              className="w-full h-9 px-3 bg-transparent border border-white/[.08] rounded-md text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa] transition-colors"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-9 px-3 bg-transparent border border-white/[.08] rounded-md text-[13px] text-white focus:outline-none focus:border-[#a78bfa] transition-colors cursor-pointer"
          >
            <option value="date" className="bg-[#141414]">Sort by Date</option>
            <option value="valuation" className="bg-[#141414]">Sort by Valuation</option>
            <option value="equity" className="bg-[#141414]">Sort by Equity %</option>
          </select>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center text-2xl">📊</div>
            <h3 className="text-white font-medium mb-1">No calculations yet</h3>
            <p className="text-[13px] text-white/40">Run your first analysis to see history here</p>
          </div>
        ) : (
          <div className="space-y-2">
            {items.map((item) => {
              const equityCost = (item.equityPercent / 100) * item.valuation
              const commissionCost = (item.commissionPercent / 100) * item.ltv
              return (
                <div 
                  key={item.id} 
                  className={`flex items-center justify-between p-4 rounded-xl border border-white/[.04] bg-[#0a0a0a] hover:bg-white/[.02] transition-all ${deletingId === item.id ? 'opacity-0 scale-95' : 'opacity-100'}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="text-[14px] font-medium text-white truncate">{item.clientName}</span>
                      <span className="text-[11px] text-white/40">{item.date}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-[13px] text-white/60">
                      <span>Val: ${(item.valuation / 1000000).toFixed(1)}M</span>
                      <span>LTV: ${(item.ltv / 1000).toFixed(0)}k</span>
                      <span className={equityCost > commissionCost ? 'text-[#e5484d]' : 'text-[#30a46c]'}>
                        {equityCost > commissionCost ? 'Equity Expensive' : 'Equity Cheap'}
                      </span>
                    </div>
                    {item.notes && (
                      <p className="text-[12px] text-white/40 mt-1 truncate">{item.notes}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="ml-4 h-8 px-3 text-[13px] text-[#e5484d] hover:bg-[#e5484d]/10 rounded-md transition-colors"
                  >
                    Delete
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}