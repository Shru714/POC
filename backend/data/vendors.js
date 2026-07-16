import { v4 as uuidv4 } from 'uuid';

const countries = ['USA', 'UK', 'India', 'Germany', 'France', 'Canada', 'Australia', 'Singapore'];
const statuses = ['Active', 'Inactive', 'Awaiting Approval'];

const generateVendors = () => {
  const vendors = [];
  const vendorNames = [
    'Acme Corp', 'TechVendor Inc', 'Global Supplies', 'Office Depot', 
    'CloudServices Ltd', 'Digital Solutions', 'Enterprise Partners',
    'Innovation Labs', 'Smart Systems', 'Future Tech', 'Alpha Industries',
    'Beta Corporation', 'Gamma Solutions', 'Delta Services', 'Epsilon Co'
  ];
  
  for (let i = 0; i < vendorNames.length; i++) {
    const country = countries[Math.floor(Math.random() * countries.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const createdAt = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000);
    
    vendors.push({
      id: uuidv4(),
      vendorName: vendorNames[i],
      vendorCode: `VEN${String(i + 1).padStart(4, '0')}`,
      gstNumber: `${Math.floor(Math.random() * 10)}${Math.random().toString(36).substring(2, 15).toUpperCase()}`,
      panNumber: `${Math.random().toString(36).substring(2, 7).toUpperCase()}${Math.floor(1000 + Math.random() * 9000)}A`,
      email: `${vendorNames[i].toLowerCase().replace(/\s+/g, '.')}@example.com`,
      phone: `+1-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
      country,
      status,
      createdAt: createdAt.toISOString(),
      invoiceCount: Math.floor(Math.random() * 100) + 1,
      totalAmount: Math.floor(Math.random() * 500000) + 10000
    });
  }
  
  return vendors.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

let vendors = generateVendors();

export const getVendors = () => vendors;

export const getVendorById = (id) => vendors.find(v => v.id === id);

export const createVendor = (vendorData) => {
  const newVendor = {
    id: uuidv4(),
    vendorCode: `VEN${String(vendors.length + 1).padStart(4, '0')}`,
    ...vendorData,
    createdAt: new Date().toISOString(),
    invoiceCount: 0,
    totalAmount: 0
  };
  vendors.unshift(newVendor);
  return newVendor;
};

export const updateVendor = (id, updates) => {
  const index = vendors.findIndex(v => v.id === id);
  if (index !== -1) {
    vendors[index] = { ...vendors[index], ...updates };
    return vendors[index];
  }
  return null;
};

export const deleteVendor = (id) => {
  const index = vendors.findIndex(v => v.id === id);
  if (index !== -1) {
    const deleted = vendors.splice(index, 1);
    return deleted[0];
  }
  return null;
};
