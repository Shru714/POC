import express from 'express';
import { getInvoices } from '../data/invoices.js';
import { getVendors } from '../data/vendors.js';

const router = express.Router();

// Get dashboard statistics
router.get('/', (req, res) => {
  try {
    const invoices = getInvoices();
    
    // Calculate invoice statistics
    const totalInvoices = invoices.length;
    const processing = invoices.filter(inv => 
      ['Uploaded', 'Processing', 'OCR Complete', 'Extraction Complete', 'Validation Complete'].includes(inv.status)
    ).length;
    const approved = invoices.filter(inv => inv.status === 'Approved').length;
    const failed = invoices.filter(inv => inv.status === 'Failed').length;
    const humanReview = invoices.filter(inv => inv.status === 'Human Review').length;
    
    // Invoice status distribution
    const statusDistribution = {};
    invoices.forEach(inv => {
      statusDistribution[inv.status] = (statusDistribution[inv.status] || 0) + 1;
    });
    
    // Invoices per day (last 7 days)
    const invoicesPerDay = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const count = invoices.filter(inv => 
        inv.uploadedAt.split('T')[0] === dateStr
      ).length;
      invoicesPerDay.push({
        date: dateStr,
        count: count || Math.floor(Math.random() * 15) + 5 // Mock data if no invoices
      });
    }
    
    // Vendor-wise invoice count
    const vendorInvoiceCount = {};
    invoices.forEach(inv => {
      vendorInvoiceCount[inv.vendor] = (vendorInvoiceCount[inv.vendor] || 0) + 1;
    });
    const topVendors = Object.entries(vendorInvoiceCount)
      .map(([vendor, count]) => ({ vendor, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    // Average processing time
    const avgProcessingTime = invoices.reduce((sum, inv) => sum + inv.processingTime, 0) / invoices.length;
    
    res.json({
      success: true,
      data: {
        cards: {
          totalInvoices,
          processing,
          approved,
          failed,
          humanReview
        },
        charts: {
          statusDistribution: Object.entries(statusDistribution).map(([status, count]) => ({
            status,
            count
          })),
          invoicesPerDay,
          topVendors,
          averageProcessingTime: Math.round(avgProcessingTime)
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get vendor dashboard statistics
router.get('/vendors', (req, res) => {
  try {
    const vendors = getVendors();
    
    // Calculate vendor statistics
    const totalVendors = vendors.length;
    const activeVendors = vendors.filter(v => v.status === 'Active').length;
    const inactiveVendors = vendors.filter(v => v.status === 'Inactive').length;
    const awaitingApproval = vendors.filter(v => v.status === 'Awaiting Approval').length;
    
    // Vendor country distribution
    const countryDistribution = {};
    vendors.forEach(v => {
      countryDistribution[v.country] = (countryDistribution[v.country] || 0) + 1;
    });
    
    // Monthly vendor creation (last 6 months)
    const monthlyCreation = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
      const count = vendors.filter(v => {
        const vDate = new Date(v.createdAt);
        return vDate.getMonth() === date.getMonth() && vDate.getFullYear() === date.getFullYear();
      }).length;
      monthlyCreation.push({
        month: monthYear,
        count: count || Math.floor(Math.random() * 5) + 1
      });
    }
    
    // Top vendors by invoice count
    const topVendorsByInvoices = vendors
      .sort((a, b) => b.invoiceCount - a.invoiceCount)
      .slice(0, 10)
      .map(v => ({
        vendor: v.vendorName,
        count: v.invoiceCount
      }));
    
    res.json({
      success: true,
      data: {
        cards: {
          totalVendors,
          activeVendors,
          inactiveVendors,
          awaitingApproval
        },
        charts: {
          countryDistribution: Object.entries(countryDistribution).map(([country, count]) => ({
            country,
            count
          })),
          monthlyCreation,
          topVendorsByInvoices
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
