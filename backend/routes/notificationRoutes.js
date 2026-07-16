import express from 'express';
import {
  getNotifications,
  getNotificationById,
  createNotification,
  markAsRead,
  markAllAsRead,
  getUnreadCount
} from '../data/notifications.js';

const router = express.Router();

// Get all notifications
router.get('/', (req, res) => {
  try {
    const notifications = getNotifications();
    const unreadCount = getUnreadCount();
    
    res.json({
      success: true,
      data: notifications,
      total: notifications.length,
      unreadCount
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get notification by ID
router.get('/:id', (req, res) => {
  try {
    const notification = getNotificationById(req.params.id);
    if (!notification) {
      return res.status(404).json({ success: false, error: 'Notification not found' });
    }
    res.json({ success: true, data: notification });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Mark notification as read
router.put('/:id/read', (req, res) => {
  try {
    const notification = markAsRead(req.params.id);
    if (!notification) {
      return res.status(404).json({ success: false, error: 'Notification not found' });
    }
    res.json({
      success: true,
      message: 'Notification marked as read',
      data: notification
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Mark all notifications as read
router.put('/read/all', (req, res) => {
  try {
    const notifications = markAllAsRead();
    res.json({
      success: true,
      message: 'All notifications marked as read',
      data: notifications
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
