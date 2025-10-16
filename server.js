const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const NOTIFICATION_URL = process.env.NOTIFICATION_URL || `http://localhost:${PORT}/webhook/notifications`;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sample data for dashboard
const dashboardData = {
  stats: {
    totalUsers: 1248,
    totalRevenue: 45678,
    totalOrders: 892,
    conversionRate: 3.24
  },
  recentActivity: [
    {
      id: 1,
      type: 'user',
      title: 'New user registered',
      description: 'John Doe joined the platform',
      time: '2 minutes ago',
      timestamp: new Date(Date.now() - 2 * 60 * 1000)
    },
    {
      id: 2,
      type: 'order',
      title: 'Order completed',
      description: 'Order #1234 was successfully processed',
      time: '5 minutes ago',
      timestamp: new Date(Date.now() - 5 * 60 * 1000)
    },
    {
      id: 3,
      type: 'payment',
      title: 'Payment received',
      description: '$299.99 payment processed',
      time: '10 minutes ago',
      timestamp: new Date(Date.now() - 10 * 60 * 1000)
    },
    {
      id: 4,
      type: 'user',
      title: 'User updated profile',
      description: 'Jane Smith updated her profile information',
      time: '15 minutes ago',
      timestamp: new Date(Date.now() - 15 * 60 * 1000)
    }
  ],
  chartData: {
    revenue: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [12000, 19000, 15000, 25000, 22000, 30000]
    },
    users: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [100, 150, 200, 250, 300, 400]
    }
  }
};

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Dashboard API Server is running!',
    version: '1.0.0',
    endpoints: {
      dashboard: '/api/dashboard',
      stats: '/api/stats',
      activity: '/api/activity',
      charts: '/api/charts'
    }
  });
});

// Dashboard data endpoint
app.get('/api/dashboard', (req, res) => {
  try {
    res.json({
      success: true,
      data: dashboardData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard data',
      error: error.message
    });
  }
});

// Stats endpoint
app.get('/api/stats', (req, res) => {
  try {
    res.json({
      success: true,
      data: dashboardData.stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching stats',
      error: error.message
    });
  }
});

// Recent activity endpoint
app.get('/api/activity', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const activities = dashboardData.recentActivity.slice(0, limit);
    
    res.json({
      success: true,
      data: activities
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching activity data',
      error: error.message
    });
  }
});

// Charts data endpoint
app.get('/api/charts', (req, res) => {
  try {
    res.json({
      success: true,
      data: dashboardData.chartData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching chart data',
      error: error.message
    });
  }
});

// Store notifications in memory (in production, use a database)
let notifications = [];

// Webhook endpoint to receive notifications from another app
app.post('/webhook/notifications', (req, res) => {
    try {
        const { message, timestamp, type } = req.body;
        
        console.log('🔔 Webhook called - Notification received:');
        console.log('Message:', message);
        console.log('Type:', type);
        console.log('Timestamp:', timestamp);
        console.log('Full body:', req.body);
        
        // Create notification object
        const notification = {
            id: Date.now(),
            title: `Notification: ${type || 'Info'}`,
            message: message,
            type: type || 'info',
            source: 'External Form App',
            timestamp: timestamp || new Date().toISOString(),
            read: false
        };

        // Add to notifications array
        notifications.unshift(notification);
        notifications = notifications.slice(0, 100); // Keep only last 100

        // Process the notification in your validateWebHookForm app:
        // - Save to your database
        // - Show to users
        // - Send notifications
        // - Update UI
        
        console.log('✅ Notification processed successfully, ID:', notification.id);
        
        res.json({ 
            success: true, 
            message: 'Notification received by validateWebHookForm',
            notification_id: notification.id
        });
    } catch (error) {
        console.log('❌ Error processing notification:', error.message);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Webhook endpoint to receive form submissions from other apps
app.post('/api/webhook', (req, res) => {
  try {
    const { 
      form_name, 
      form_data, 
      user_email, 
      user_name, 
      timestamp,
      app_name = 'External App'
    } = req.body;
    
    // Form webhook received
    
    // Create notification
    const notification = {
      id: Date.now(),
      title: `New Form Submission: ${form_name || 'Form'}`,
      message: `User ${user_name || user_email || 'Someone'} submitted the form`,
      type: 'form_submission',
      source: app_name,
      timestamp: new Date().toISOString(),
      read: false,
      data: {
        form_name,
        form_data,
        user_email,
        user_name
      }
    };

    // Add to notifications array
    notifications.unshift(notification);
    notifications = notifications.slice(0, 100); // Keep only last 100

    res.json({
      success: true,
      message: 'Form submission received successfully',
      notification_id: notification.id
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error processing form submission',
      error: error.message
    });
  }
});

// Get all notifications
app.get('/api/notifications', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const notificationsList = notifications.slice(0, limit);
    
    res.json({
      success: true,
      data: notificationsList,
      total: notifications.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching notifications',
      error: error.message
    });
  }
});

// Mark notification as read
app.put('/api/notifications/:id/read', (req, res) => {
  try {
    const notificationId = parseInt(req.params.id);
    const notification = notifications.find(n => n.id === notificationId);
    
    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    notification.read = true;
    
    res.json({
      success: true,
      message: 'Notification marked as read'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating notification',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    notifications_count: notifications.length
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
