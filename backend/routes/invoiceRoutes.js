import express from 'express';
import {
  getInvoices,
  getInvoiceById,
  createInvoice,
  updateInvoice,
  deleteInvoice,
  progressInvoiceStatus
} from '../data/invoices.js';

const router = express.Router();

// Get all invoices
router.get('/', (req, res) => {
  try {
    const invoices = getInvoices();
    res.json({
      success: true,
      data: invoices,
      total: invoices.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get invoice by ID
router.get('/:id', (req, res) => {
  try {
    const invoice = getInvoiceById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ success: false, error: 'Invoice not found' });
    }
    res.json({ success: true, data: invoice });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Upload invoice
router.post('/', (req, res) => {
  try {
    const upload = req.app.get('upload');
    
    upload.single('file')(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, error: err.message });
      }
      
      if (!req.file) {
        return res.status(400).json({ success: false, error: 'No file uploaded' });
      }
      
      const invoiceData = {
        filename: req.file.originalname,
        vendor: req.body.vendor || 'Unknown Vendor',
        amount: parseFloat(req.body.amount) || 0,
        currency: req.body.currency || 'USD'
      };
      
      const newInvoice = createInvoice(invoiceData);
      
      res.status(201).json({
        success: true,
        message: 'Invoice uploaded successfully',
        data: newInvoice
      });
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update invoice
router.put('/:id', (req, res) => {
  try {
    const updatedInvoice = updateInvoice(req.params.id, req.body);
    if (!updatedInvoice) {
      return res.status(404).json({ success: false, error: 'Invoice not found' });
    }
    res.json({
      success: true,
      message: 'Invoice updated successfully',
      data: updatedInvoice
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete invoice
router.delete('/:id', (req, res) => {
  try {
    const deletedInvoice = deleteInvoice(req.params.id);
    if (!deletedInvoice) {
      return res.status(404).json({ success: false, error: 'Invoice not found' });
    }
    res.json({
      success: true,
      message: 'Invoice deleted successfully',
      data: deletedInvoice
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Progress invoice status (for auto-progression)
router.post('/:id/progress', (req, res) => {
  try {
    const progressedInvoice = progressInvoiceStatus(req.params.id);
    if (!progressedInvoice) {
      return res.status(404).json({ success: false, error: 'Invoice not found' });
    }
    res.json({
      success: true,
      data: progressedInvoice
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
