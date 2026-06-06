import React from 'react'
import Message from './Message'

const sample = [
  {id:1, role:'assistant', text:'Hello — I can help with benefits, claims, and provider searches.'},
  {id:2, role:'user', text:'What is covered under my plan for physical therapy?'},
  {id:3, role:'assistant', text:'Your plan covers up to 20 sessions per year with prior authorization.'}
]

export default function ChatWindow(){
  return (
    <div className="h-full flex flex-col bg-slate-50 rounded-md shadow-sm p-4">
      <div className="flex-1 overflow-auto space-y-4">
        {sample.map(m => <Message key={m.id} role={m.role} text={m.text} />)}
      </div>
    </div>
  )
}
