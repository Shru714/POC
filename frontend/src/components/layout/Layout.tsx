import { useState } from 'react'
import Sidebar from './Sidebar'
import TopNav from './TopNav'
import NotificationDrawer from './NotificationDrawer'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      <TopNav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} />
        
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
          <div className="p-6 mt-16">
            {children}
          </div>
        </main>
      </div>
      
      <NotificationDrawer />
    </div>
  )
}
