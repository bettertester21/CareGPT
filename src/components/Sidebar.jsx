import React from 'react'

function NavItem({children, active}){
  return (
    <div className={`flex items-center gap-3 px-4 py-2 rounded-md cursor-pointer ${active? 'bg-primary/10 text-primary' : 'text-slate-700 hover:bg-slate-100'}`}>
      {children}
    </div>
  )
}

export default function Sidebar(){
  return (
    <aside className="h-full border-r bg-white p-4">
      <div className="mb-6">
        <div className="text-sm text-slate-500">Conversations</div>
      </div>
      <nav className="space-y-2">
        <NavItem active>New conversation</NavItem>
        <NavItem>Claims</NavItem>
        <NavItem>Benefits</NavItem>
        <NavItem>Find a Provider</NavItem>
      </nav>
      <div className="mt-auto pt-4 text-xs text-slate-500">
        <div>Version 0.1</div>
      </div>
    </aside>
  )
}
