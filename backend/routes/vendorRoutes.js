import express from 'express';
import {
  getVendors,
  getVendorById,
  createVendor,
  updateVendor,
  deleteVendor
} from '../data/vendors.js';

const router = express.Router();

// Get all vendors
router.get('/', (req, res) => {
  try {
    const vendors = getVendors();
    res.json({
      success: true,
      data: vendors,
      total: vendors.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get vendor by ID
router.get('/:id', (req, res) => {
  try {
    const vendor = getVendorById(req.params.id);
    if (!vendor) {
      return res.status(404).json({ success: false, error: 'Vendor not found' });
    }
    res.json({ success: true, data: vendor });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create vendor
router.post('/', (req, res) => {
  try {
    const { vendorName, gstNumber, panNumber, email, phone, country, status } = req.body;
    
    // Basic validation
    if (!vendorName || !email) {
      return res.status(400).json({
        success: false,
        error: 'Vendor name and email are required'
      });
    }
    
    const newVendor = createVendor(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Vendor created successfully',
      data: newVendor
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update vendor
router.put('/:id', (req, res) => {
  try {
    const updatedVendor = updateVendor(req.params.id, req.body);
    if (!updatedVendor) {
      return res.status(404).json({ success: false, error: 'Vendor not found' });
    }
    res.json({
      success: true,
      message: 'Vendor updated successfully',
      data: updatedVendor
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete vendor
router.delete('/:id', (req, res) => {
  try {
    const deletedVendor = deleteVendor(req.params.id);
    if (!deletedVendor) {
      return res.status(404).json({ success: false, error: 'Vendor not found' });
    }
    res.json({
      success: true,
      message: 'Vendor deleted successfully',
      data: deletedVendor
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
