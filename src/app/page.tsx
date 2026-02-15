'use client'

import { useState, useEffect } from 'react'
import { Calculator } from '@/components/Calculator'
import { Dashboard } from '@/components/Dashboard'
import { Settings } from '@/components/Settings'
import { Toast } from '@/components/Toast'
import { ShareReport } from '@/components/ShareReport'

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

export default function Home() {
  const [activeTab, setActiveTab] = useState('calculator')
  const [items, setItems] = useState<Calculation[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [showShareModal, setShowShareModal] = useState(false)
  const [currentShareData, setCurrentShareData] = useState<Calculation | null>(null)

  const initialData: Calculation[] = [
    {
      id: '1',
      date: '2024-03-15',
      clientName: 'Sarah Chen',
      ltv: 50000,
      valuation: 5000000,
      equityPercent: 8,
      commissionPercent: 15,
      notes: 'Enterprise SaaS intro via cousin'
    },
    {
      id: '2',
      date: '2024-03-14',
      clientName: 'Marcus Rodriguez',
      ltv: 30000,
      valuation: 2000000,
      equityPercent: 12,
      commissionPercent: 15,
      notes: 'Insurance broker connection'
    },
    {
      id: '3',
      date: '2024-03-12',
      clientName: 'Emily Watson',
      ltv: 25000,
      valuation: 1000000,
      equityPercent: 15,
      commissionPercent: 20,
      notes: 'Family friend introduction'
    },
    {
      id: '4',
      date: '2024-03-10',
      clientName: 'James Liu',
      ltv: 200000,
      valuation: 20000000,
      equityPercent: 5,
      commissionPercent: 10,
      notes: 'Strategic partner intro'
    },
    {
      id: '5',
      date: '2024-03-08',
      clientName: 'David Park',
      ltv: 20000,
      valuation: 800000,
      equityPercent: 10,
      commissionPercent: 15,
      notes: 'Angel investor connection'
    },
    {
      id: '6',
      date: '2024-03-05',
      clientName: 'Olivia Martinez',
      ltv: 75000,
      valuation: 3000000,
      equityPercent: 7,
      commissionPercent: 12,
      notes: 'Industry veteran referral'
    },
    {
      id: '7',
      date: '2024-03-03',
      clientName: 'Alex Thompson',
      ltv: 120000,
      valuation: 8000000,
      equityPercent: 6,
      commissionPercent: 15,
      notes: 'VC warm introduction'
    },
    {
      id: '8',
      date: '2024-03-01',
      clientName: 'Rachel Kim',
      ltv: 40000,
      valuation: 1500000,
      equityPercent: 12,
      commissionPercent: 18,
      notes: 'Former colleague referral'
    },
    {
      id: '9',
      date: '2024-02-28',
      clientName: 'Michael Chen',
      ltv: 60000,
      valuation: 4000000,
      equityPercent: 8,
      commissionPercent: 15,
      notes: 'University alumni network'
    },
    {
      id: '10',
      date: '2024-02-25',
      clientName: 'Jessica Lee',
      ltv: 180000,
      valuation: 15000000,
      equityPercent: 4,
      commissionPercent: 10,
      notes: 'Advisory board connection'
    },
    {
      id: '11',
      date: '2024-02-22',
      clientName: 'Daniel Garcia',
      ltv: 15000,
      valuation: 600000,
      equityPercent: 20,
      commissionPercent: 25,
      notes: 'Local business owner intro'
    },
    {
      id: '12',
      date: '2024-02-20',
      clientName: 'Sophia Wang',
      ltv: 45000,
      valuation: 2500000,
      equityPercent: 10,
      commissionPercent: 15,
      notes: 'Accelerator mentor referral'
    }
  ]

  useEffect(() => {
    const saved = localStorage.getItem('equityCalculations')
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {
        setItems(initialData)
      }
    } else {
      setItems(initialData)
    }
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('equityCalculations', JSON.stringify(items))
    }
  }, [items, loading])

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id))
    setToast({ message: 'Calculation deleted successfully', type: 'success' })
  }

  const handleSaveCalculation = (calc: Omit<Calculation, 'id' | 'date'>) => {
    const newCalc: Calculation = {
      ...calc,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0]
    }
    setItems([newCalc, ...items])
    setToast({ message: 'Calculation saved to history', type: 'success' })
  }

  const handleClearHistory = () => {
    setItems([])
    setToast({ message: 'History cleared', type: 'success' })
  }

  const handleExportData = () => {
    const dataStr = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const filteredItems = items.filter(item => 
    item.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.notes.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
    if (sortBy === 'valuation') return b.valuation - a.valuation
    if (sortBy === 'equity') return b.equityPercent - a.equityPercent
    return 0
  })

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <nav className="sticky top-0 z-50 border-b border-white/[.08] bg-[#0a0a0a]/80 backdrop-blur">
        <div className="max-w-[1200px] mx-auto px-6 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#a78bfa] flex items-center justify-center text-black font-bold text-xs">IE</div>
            <span className="font-semibold text-sm tracking-tight">Intro Equity Calc</span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setActiveTab('calculator')}
              className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${activeTab === 'calculator' ? 'bg-[#a78bfa]/10 text-[#a78bfa]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              Calculator
            </button>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${activeTab === 'dashboard' ? 'bg-[#a78bfa]/10 text-[#a78bfa]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${activeTab === 'settings' ? 'bg-[#a78bfa]/10 text-[#a78bfa]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto p-6">
        {activeTab === 'calculator' && (
          <Calculator 
            onSave={handleSaveCalculation} 
            onShare={(data) => {
              setCurrentShareData(data)
              setShowShareModal(true)
            }}
          />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard 
            items={filteredItems}
            loading={loading}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onDelete={handleDelete}
            onClear={handleClearHistory}
          />
        )}
        {activeTab === 'settings' && (
          <Settings onExport={handleExportData} />
        )}
      </main>

      {showShareModal && currentShareData && (
        <ShareReport 
          data={currentShareData} 
          onClose={() => setShowShareModal(false)} 
        />
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type}
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}