'use client'

import { useState } from 'react'

interface ShareData {
  clientName: string
  ltv: number
  valuation: number
  equityPercent: number
  commissionPercent: number
  equityCost: number
  commissionCost: number
  recommendation: string
}

interface ShareReportProps {
  data: ShareData
  onClose: () => void
}

export function ShareReport({ data, onClose }: ShareReportProps) {
  const [copied, setCopied] = useState(false)

  const reportText = `INTRO EQUITY ANALYSIS
Generated via Intro Equity Calculator

Client: ${data.clientName}
Lifetime Value: $${data.ltv.toLocaleString()}
Company Valuation: $${data.valuation.toLocaleString()}

EQUITY OFFER: ${data.equityPercent}%
Cost today: $${data.equityCost.toLocaleString()}
Cost at 10x valuation: $${(data.equityCost * 10).toLocaleString()}

COMMISSION ALTERNATIVE: ${data.commissionPercent}%
One-time cost: $${data.commissionCost.toLocaleString()}

RECOMMENDATION: ${data.recommendation}
Potential savings: $${Math.abs(data.equityCost - data.commissionCost).toLocaleString()}

Analysis based on community-sourced founder data.`

  const handleCopy = () => {
    navigator.clipboard.writeText(reportText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-[#141414] border border-white/[.08] rounded-[20px] max-w-lg w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Shareable Report</h3>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">✕</button>
        </div>
        <div className="bg-[#0a0a0a] rounded-lg p-4 border border-white/[.08] mb-4">
          <pre className="text-[13px] text-white/80 whitespace-pre-wrap font-mono leading-relaxed">
            {reportText}
          </pre>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex-1 h-10 bg-white text-black text-[13px] font-medium rounded-full hover:bg-gray-200 active:scale-95 transition-all"
          >
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </button>
          <button
            onClick={onClose}
            className="h-10 px-6 bg-transparent border border-white/[.08] text-white text-[13px] font-medium rounded-full hover:bg-white/5 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}