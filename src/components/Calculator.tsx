'use client'

import { useState } from 'react'

interface CalculatorProps {
  onSave: (calc: {
    clientName: string
    ltv: number
    valuation: number
    equityPercent: number
    commissionPercent: number
    notes: string
  }) => void
  onShare: (data: any) => void
}

export function Calculator({ onSave, onShare }: CalculatorProps) {
  const [clientName, setClientName] = useState('')
  const [ltv, setLtv] = useState('')
  const [valuation, setValuation] = useState('')
  const [equityPercent, setEquityPercent] = useState('10')
  const [commissionPercent, setCommissionPercent] = useState('15')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!clientName.trim()) newErrors.clientName = 'Client name is required'
    if (!ltv || parseFloat(ltv) <= 0) newErrors.ltv = 'Valid LTV is required'
    if (!valuation || parseFloat(valuation) <= 0) newErrors.valuation = 'Valid valuation is required'
    if (!equityPercent || parseFloat(equityPercent) < 0 || parseFloat(equityPercent) > 100) {
      newErrors.equityPercent = 'Equity must be between 0-100'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setShowResults(true)
    }
  }

  const handleSave = () => {
    onSave({
      clientName,
      ltv: parseFloat(ltv),
      valuation: parseFloat(valuation),
      equityPercent: parseFloat(equityPercent),
      commissionPercent: parseFloat(commissionPercent),
      notes
    })
    resetForm()
  }

  const resetForm = () => {
    setClientName('')
    setLtv('')
    setValuation('')
    setEquityPercent('10')
    setCommissionPercent('15')
    setNotes('')
    setErrors({})
    setShowResults(false)
  }

  const equityCost = (parseFloat(equityPercent) / 100) * parseFloat(valuation || '0')
  const commissionCost = (parseFloat(commissionPercent) / 100) * parseFloat(ltv || '0')
  const difference = equityCost - commissionCost
  const recommendation = equityCost > commissionCost ? 'Pay Commission' : 'Give Equity'
  const savings = Math.abs(difference)

  const sensitivity = [
    { label: 'Current Valuation', mult: 1 },
    { label: '2x Valuation', mult: 2 },
    { label: '5x Valuation', mult: 5 },
    { label: '10x Valuation', mult: 10 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">Equity vs Commission</h1>
          <p className="text-sm text-white/60 mt-1">Compare the true cost of giving equity versus paying commission for introductions</p>
        </div>
      </div>

      <div className="bento-grid">
        <div className="feature bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
          <form onSubmit={handleSubmit} className="space-y-4 h-full flex flex-col">
            <div className="grid grid-cols-2 gap-4 flex-1">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-white/80">Client Name</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Acme Corp"
                  className={`w-full h-9 px-3 bg-transparent border rounded-md text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa] transition-colors ${errors.clientName ? 'border-[#e5484d]' : 'border-white/[.08]'}`}
                />
                {errors.clientName && <p className="text-[11px] text-[#e5484d]">{errors.clientName}</p>}
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-white/80">Client LTV ($)</label>
                <input
                  type="number"
                  value={ltv}
                  onChange={(e) => setLtv(e.target.value)}
                  placeholder="e.g., 50000"
                  className={`w-full h-9 px-3 bg-transparent border rounded-md text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa] transition-colors ${errors.ltv ? 'border-[#e5484d]' : 'border-white/[.08]'}`}
                />
                {errors.ltv && <p className="text-[11px] text-[#e5484d]">{errors.ltv}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-white/80">Company Valuation ($)</label>
                <input
                  type="number"
                  value={valuation}
                  onChange={(e) => setValuation(e.target.value)}
                  placeholder="e.g., 5000000"
                  className={`w-full h-9 px-3 bg-transparent border rounded-md text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa] transition-colors ${errors.valuation ? 'border-[#e5484d]' : 'border-white/[.08]'}`}
                />
                {errors.valuation && <p className="text-[11px] text-[#e5484d]">{errors.valuation}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-white/80">Equity Offered (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={equityPercent}
                  onChange={(e) => setEquityPercent(e.target.value)}
                  placeholder="e.g., 10"
                  className={`w-full h-9 px-3 bg-transparent border rounded-md text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa] transition-colors ${errors.equityPercent ? 'border-[#e5484d]' : 'border-white/[.08]'}`}
                />
                {errors.equityPercent && <p className="text-[11px] text-[#e5484d]">{errors.equityPercent}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-white/80">Commission Rate (%)</label>
                <input
                  type="number"
                  value={commissionPercent}
                  onChange={(e) => setCommissionPercent(e.target.value)}
                  placeholder="e.g., 15"
                  className="w-full h-9 px-3 bg-transparent border border-white/[.08] rounded-md text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-white/80">Notes</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Warm intro via advisor"
                  className="w-full h-9 px-3 bg-transparent border border-white/[.08] rounded-md text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa] transition-colors"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-white/[.08]">
              <button
                type="submit"
                className="h-9 px-4 bg-white text-black text-[13px] font-medium rounded-full hover:bg-gray-200 active:scale-95 transition-all"
              >
                Calculate
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="h-9 px-4 bg-transparent border border-white/[.08] text-white text-[13px] font-medium rounded-full hover:bg-white/5 transition-colors"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {showResults && (
          <>
            <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 flex flex-col justify-between hover:border-white/[.15] transition-colors">
              <div>
                <h3 className="text-[13px] font-medium text-white/60 uppercase tracking-wider mb-4">Equity Cost</h3>
                <div className="text-3xl font-semibold text-white tabular-nums tracking-tight">
                  ${equityCost.toLocaleString()}
                </div>
                <p className="text-[13px] text-white/40 mt-1">{equityPercent}% of ${parseInt(valuation).toLocaleString()}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/[.08]">
                <div className="text-[13px] text-white/60">
                  At 10x valuation: <span className="text-white tabular-nums">${(equityCost * 10).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 flex flex-col justify-between hover:border-white/[.15] transition-colors">
              <div>
                <h3 className="text-[13px] font-medium text-white/60 uppercase tracking-wider mb-4">Commission Cost</h3>
                <div className="text-3xl font-semibold text-[#30a46c] tabular-nums tracking-tight">
                  ${commissionCost.toLocaleString()}
                </div>
                <p className="text-[13px] text-white/40 mt-1">{commissionPercent}% of ${parseInt(ltv).toLocaleString()}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/[.08]">
                <div className="text-[13px] text-white/60">
                  One-time payment vs permanent dilution
                </div>
              </div>
            </div>

            <div className="wide bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[13px] font-medium text-white/60 uppercase tracking-wider">Recommendation</h3>
                <span className={`px-2 py-1 rounded text-[11px] font-medium ${recommendation === 'Pay Commission' ? 'bg-[#30a46c]/20 text-[#30a46c]' : 'bg-[#f0a000]/20 text-[#f0a000]'}`}>
                  {recommendation}
                </span>
              </div>
              <p className="text-[15px] text-white leading-relaxed max-w-prose">
                {recommendation === 'Pay Commission' 
                  ? `Paying commission saves you $${savings.toLocaleString()} today. If your company grows 10x, giving ${equityPercent}% equity would cost you $${(equityCost * 10).toLocaleString()} instead of a one-time $${commissionCost.toLocaleString()} commission.`
                  : `Giving equity costs less today, but consider the long-term implications. At 10x valuation, this ${equityPercent}% will be worth $${(equityCost * 10).toLocaleString()}.`
                }
              </p>
              <div className="flex gap-2 mt-6">
                <button
                  onClick={() => onShare({ clientName, ltv: parseFloat(ltv), valuation: parseFloat(valuation), equityPercent: parseFloat(equityPercent), commissionPercent: parseFloat(commissionPercent), equityCost, commissionCost, recommendation })}
                  className="h-8 px-3 bg-[#a78bfa] text-black text-[13px] font-medium rounded-full hover:bg-[#8b5cf6] active:scale-95 transition-all"
                >
                  Share Report
                </button>
                <button
                  onClick={handleSave}
                  className="h-8 px-3 bg-transparent border border-white/[.08] text-white text-[13px] font-medium rounded-full hover:bg-white/5 transition-colors"
                >
                  Save to History
                </button>
              </div>
            </div>

            <div className="tall bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
              <h3 className="text-[13px] font-medium text-white/60 uppercase tracking-wider mb-4">Sensitivity Analysis</h3>
              <div className="space-y-3">
                {sensitivity.map((scenario) => (
                  <div key={scenario.label} className="flex items-center justify-between py-2 border-b border-white/[.04] last:border-0">
                    <span className="text-[13px] text-white/60">{scenario.label}</span>
                    <span className="text-[13px] font-medium text-white tabular-nums">
                      ${(equityCost * scenario.mult).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-white/40 mt-4 leading-relaxed">
                Shows what your equity offer costs at different valuation multiples. Commission remains fixed at ${commissionCost.toLocaleString()}.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}