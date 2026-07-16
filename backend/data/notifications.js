import { v4 as uuidv4 } from 'uuid';

const notificationTypes = ['success', 'warning', 'error', 'info'];
const messages = [
  'Invoice INV-{num} has been successfully processed',
  'New invoice uploaded by {vendor}',
  'Invoice INV-{num} requires human review',
  'Invoice INV-{num} validation completed',
  'Low confidence score detected for INV-{num}',
  'Vendor {vendor} has been approved',
  'New vendor registration: {vendor}',
  'Invoice INV-{num} approved successfully'
];

const generateNotifications = () => {
  const notifications = [];
  const now = Date.now();
  
  for (let i = 0; i < 25; i++) {
    const timestamp = new Date(now - Math.random() * 7 * 24 * 60 * 60 * 1000);
    const message = messages[Math.floor(Math.random() * messages.length)]
      .replace('{num}', String(Math.floor(Math.random() * 100) + 1).padStart(5, '0'))
      .replace('{vendor}', ['Acme Corp', 'TechVendor Inc', 'Global Supplies'][Math.floor(Math.random() * 3)]);
    
    notifications.push({
      id: uuidv4(),
      type: notificationTypes[Math.floor(Math.random() * notificationTypes.length)],
      message,
      timestamp: timestamp.toISOString(),
      read: Math.random() > 0.4
    });
  }
  
  return notifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

let notifications = generateNotifications();

export const getNotifications = () => notifications;

export const getNotificationById = (id) => notifications.find(n => n.id === id);

export const createNotification = (notificationData) => {
  const newNotification = {
    id: uuidv4(),
    ...notificationData,
    timestamp: new Date().toISOString(),
    read: false
  };
  notifications.unshift(newNotification);
  return newNotification;
};

export const markAsRead = (id) => {
  const notification = notifications.find(n => n.id === id);
  if (notification) {
    notification.read = true;
    return notification;
  }
  return null;
};

export const markAllAsRead = () => {
  notifications.forEach(n => n.read = true);
  return notifications;
};

export const getUnreadCount = () => notifications.filter(n => !n.read).length;
