import React, {useState} from 'react'

export default function Composer(){
  const [value, setValue] = useState('')
  return (
    <div className="flex gap-3">
      <textarea value={value} onChange={e=>setValue(e.target.value)} placeholder="Ask about your plan, claims, providers..." className="flex-1 p-3 rounded-md border resize-none" rows={2} />
      <div className="flex items-center">
        <button className="px-4 py-2 rounded-md bg-primary text-white hover:bg-primary/90">Send</button>
      </div>
    </div>
  )
}
