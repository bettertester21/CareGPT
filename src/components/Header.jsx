import React from 'react'

export default function Header(){
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">CS</div>
        <div>
          <h1 className="text-lg font-semibold">CareSource GPT</h1>
          <p className="text-xs text-slate-500">Your healthcare assistant</p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm text-slate-600">
        <div className="hidden md:block">Signed in as <span className="font-medium">Member</span></div>
        <button className="px-3 py-1 rounded-md bg-slate-100 hover:bg-slate-200">Help</button>
      </div>
    </header>
  )
}
