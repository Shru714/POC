export interface Invoice {
  id: string
  invoiceNumber: string
  vendor: string
  uploadedAt: string
  status: InvoiceStatus
  confidenceScore: number
  amount: number
  currency: string
  filename: string
  processingTime: number
}

export type InvoiceStatus =
  | 'Uploaded'
  | 'Processing'
  | 'OCR Complete'
  | 'Extraction Complete'
  | 'Validation Complete'
  | 'Approved'
  | 'Failed'
  | 'Human Review'

export interface Vendor {
  id: string
  vendorName: string
  vendorCode: string
  gstNumber: string
  panNumber: string
  email: string
  phone: string
  country: string
  status: VendorStatus
  createdAt: string
  invoiceCount: number
  totalAmount: number
}

export type VendorStatus = 'Active' | 'Inactive' | 'Awaiting Approval'

export interface DashboardStats {
  cards: {
    totalInvoices: number
    processing: number
    approved: number
    failed: number
    humanReview: number
  }
  charts: {
    statusDistribution: { status: string; count: number }[]
    invoicesPerDay: { date: string; count: number }[]
    topVendors: { vendor: string; count: number }[]
    averageProcessingTime: number
  }
}

export interface VendorDashboardStats {
  cards: {
    totalVendors: number
    activeVendors: number
    inactiveVendors: number
    awaitingApproval: number
  }
  charts: {
    countryDistribution: { country: string; count: number }[]
    monthlyCreation: { month: string; count: number }[]
    topVendorsByInvoices: { vendor: string; count: number }[]
  }
}

export interface Notification {
  id: string
  type: 'success' | 'warning' | 'error' | 'info'
  message: string
  timestamp: string
  read: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  error?: string
  total?: number
  unreadCount?: number
}
