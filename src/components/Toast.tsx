'use client'

import { useEffect } from 'react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
      <div className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-[13px] font-medium shadow-lg ${
        type === 'success' 
          ? 'bg-[#141414] border-[#30a46c]/30 text-[#30a46c]' 
          : 'bg-[#141414] border-[#e5484d]/30 text-[#e5484d]'
      }`}>
        <span>{type === 'success' ? '✓' : '✕'}</span>
        {message}
      </div>
    </div>
  )
}