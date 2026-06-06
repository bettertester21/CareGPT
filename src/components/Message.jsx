import React from 'react'

export default function Message({role='assistant', text}){
  const isUser = role === 'user'
  return (
    <div className={`flex ${isUser? 'justify-end' : 'justify-start'}`}>
      <div className={`${isUser? 'bg-primary text-white' : 'bg-white text-slate-800'} max-w-prose p-3 rounded-lg shadow-sm`}>{text}</div>
    </div>
  )
}
