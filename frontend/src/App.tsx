import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { ToastProvider } from '@/contexts/ToastContext'
import Layout from '@/components/layout/Layout'
import Dashboard from '@/pages/Dashboard'
import InvoiceUpload from '@/pages/InvoiceUpload'
import InvoiceList from '@/pages/InvoiceList'
import VendorList from '@/pages/VendorList'
import VendorDashboard from '@/pages/VendorDashboard'
import Settings from '@/pages/Settings'
import NotificationPage from '@/pages/NotificationPage'

function App() {
  return (
    <ToastProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/invoice-upload" element={<InvoiceUpload />} />
            <Route path="/invoices" element={<InvoiceList />} />
            <Route path="/notifications" element={<NotificationPage />} />
            <Route path="/vendors" element={<VendorList />} />
            <Route path="/vendor-dashboard" element={<VendorDashboard />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
        <Toaster />
      </Router>
    </ToastProvider>
  )
}

export default App
