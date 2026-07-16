import { v4 as uuidv4 } from 'uuid';

const statuses = ['Uploaded', 'Processing', 'OCR Complete', 'Extraction Complete', 'Validation Complete', 'Approved', 'Failed', 'Human Review'];
const vendors = ['Acme Corp', 'TechVendor Inc', 'Global Supplies', 'Office Depot', 'CloudServices Ltd', 'Digital Solutions', 'Enterprise Partners'];
const currencies = ['USD', 'EUR', 'GBP', 'INR'];

// Generate mock invoices
const generateInvoices = () => {
  const invoices = [];
  const now = Date.now();
  
  for (let i = 1; i <= 50; i++) {
    const uploadedAt = new Date(now - Math.random() * 30 * 24 * 60 * 60 * 1000);
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    
    invoices.push({
      id: uuidv4(),
      invoiceNumber: `INV-${String(i).padStart(5, '0')}`,
      vendor: vendors[Math.floor(Math.random() * vendors.length)],
      uploadedAt: uploadedAt.toISOString(),
      status,
      confidenceScore: status === 'Failed' ? Math.random() * 50 + 20 : Math.random() * 30 + 70,
      amount: Math.floor(Math.random() * 50000) + 500,
      currency: currencies[Math.floor(Math.random() * currencies.length)],
      filename: `invoice_${i}.pdf`,
      processingTime: Math.floor(Math.random() * 120) + 30
    });
  }
  
  return invoices.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
};

let invoices = generateInvoices();

export const getInvoices = () => invoices;

export const getInvoiceById = (id) => invoices.find(inv => inv.id === id);

export const createInvoice = (invoiceData) => {
  const newInvoice = {
    id: uuidv4(),
    invoiceNumber: `INV-${String(invoices.length + 1).padStart(5, '0')}`,
    ...invoiceData,
    uploadedAt: new Date().toISOString(),
    status: 'Uploaded',
    confidenceScore: 0,
    processingTime: 0
  };
  invoices.unshift(newInvoice);
  
  // Simulate status progression
  setTimeout(() => updateInvoiceStatus(newInvoice.id, 'Processing'), 2000);
  
  return newInvoice;
};

export const updateInvoice = (id, updates) => {
  const index = invoices.findIndex(inv => inv.id === id);
  if (index !== -1) {
    invoices[index] = { ...invoices[index], ...updates };
    return invoices[index];
  }
  return null;
};

export const deleteInvoice = (id) => {
  const index = invoices.findIndex(inv => inv.id === id);
  if (index !== -1) {
    const deleted = invoices.splice(index, 1);
    return deleted[0];
  }
  return null;
};

export const updateInvoiceStatus = (id, newStatus) => {
  return updateInvoice(id, { status: newStatus });
};

// Simulate automatic status progression
const statusFlow = ['Uploaded', 'Processing', 'OCR Complete', 'Extraction Complete', 'Validation Complete', 'Approved'];

export const progressInvoiceStatus = (id) => {
  const invoice = getInvoiceById(id);
  if (!invoice) return null;
  
  const currentIndex = statusFlow.indexOf(invoice.status);
  if (currentIndex >= 0 && currentIndex < statusFlow.length - 1) {
    const nextStatus = statusFlow[currentIndex + 1];
    const confidenceIncrement = 15 + Math.random() * 10;
    
    return updateInvoice(id, {
      status: nextStatus,
      confidenceScore: Math.min(100, invoice.confidenceScore + confidenceIncrement),
      processingTime: invoice.processingTime + Math.floor(Math.random() * 30) + 10
    });
  }
  
  return invoice;
};
