import React from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import ChatWindow from './components/ChatWindow'
import Composer from './components/Composer'

export default function App(){
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="flex flex-col">
        <Header />
        <main className="flex-1 p-4">
          <ChatWindow />
        </main>
        <footer className="p-4 border-t bg-white">
          <Composer />
        </footer>
      </div>
    </div>
  )
}
