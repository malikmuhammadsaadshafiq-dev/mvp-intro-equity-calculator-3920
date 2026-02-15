'use client'

import { useState, useEffect } from 'react'

interface SettingsProps {
  onExport: () => void
}

export function Settings({ onExport }: SettingsProps) {
  const [displayName, setDisplayName] = useState('')
  const [darkMode, setDarkMode] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const savedName = localStorage.getItem('userDisplayName')
    if (savedName) setDisplayName(savedName)
    const savedMode = localStorage.getItem('darkMode')
    if (savedMode !== null) setDarkMode(savedMode === 'true')
  }, [])

  const handleSave = () => {
    localStorage.setItem('userDisplayName', displayName)
    localStorage.setItem('darkMode', darkMode.toString())
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">Settings</h1>
        <p className="text-sm text-white/60 mt-1">Manage your preferences and data</p>
      </div>

      <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 space-y-6 hover:border-white/[.15] transition-colors">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[13px] font-medium text-white/80">Display Name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g., Founder Name"
              className="w-full h-9 px-3 bg-transparent border border-white/[.08] rounded-md text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa] transition-colors"
            />
            <p className="text-[11px] text-white/40">Used in exported reports</p>
          </div>

          <div className="flex items-center justify-between py-4 border-t border-white/[.08]">
            <div>
              <div className="text-[13px] font-medium text-white">Dark Mode</div>
              <div className="text-[11px] text-white/40">Toggle interface theme</div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative h-6 w-11 rounded-full transition-colors ${darkMode ? 'bg-[#a78bfa]' : 'bg-white/20'}`}
            >
              <span className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        <div className="flex gap-2 pt-2 border-t border-white/[.08]">
          <button
            onClick={handleSave}
            className="h-9 px-4 bg-white text-black text-[13px] font-medium rounded-full hover:bg-gray-200 active:scale-95 transition-all"
          >
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
        <h3 className="text-[13px] font-medium text-white/60 uppercase tracking-wider mb-4">Data Management</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[14px] font-medium text-white">Export Data</div>
              <div className="text-[11px] text-white/40">Copy all calculations as JSON</div>
            </div>
            <button
              onClick={onExport}
              className="h-8 px-3 bg-transparent border border-white/[.08] text-white text-[13px] font-medium rounded-full hover:bg-white/5 transition-colors"
            >
              Export
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#141414] rounded-[20px] border border-white/[.08] p-6 hover:border-white/[.15] transition-colors">
        <h3 className="text-[13px] font-medium text-white/60 uppercase tracking-wider mb-4">About</h3>
        <p className="text-[13px] text-white/60 leading-relaxed mb-4">
          Intro Equity Calculator helps founders make informed decisions when negotiating partnership terms. 
          Compare the long-term cost of giving equity versus paying commission for client introductions.
        </p>
        <div className="flex items-center gap-2 text-[12px] text-white/40">
          <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa]" />
          Inspired by community feedback from r/startups
        </div>
      </div>
    </div>
  )
}