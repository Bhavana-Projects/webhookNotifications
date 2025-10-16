import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
    
    // Poll for new notifications every 5 seconds
    const interval = setInterval(loadNotifications, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const loadNotifications = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/notifications');
      const data = await response.json();
      
      if (data.success) {
        setNotifications(data.data);
        setLoading(false);
      }
    } catch (error) {
      console.error('Error loading notifications:', error);
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await fetch(`http://localhost:3001/api/notifications/${notificationId}/read`, {
        method: 'PUT'
      });
      
      // Update local state
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === notificationId ? { ...notif, read: true } : notif
        )
      );
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'form_submission':
        return '📝';
      case 'info':
        return 'ℹ️';
      case 'success':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'error':
        return '❌';
      default:
        return '🔔';
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <h1>📊 Dashboard</h1>
        <p>Form Submission Notifications</p>
        {unreadCount > 0 && (
          <div className="notification-counter">
            🔔 {unreadCount} new notification{unreadCount !== 1 ? 's' : ''}
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Webhook URLs Info */}
        <div className="webhook-info">
          <h3>🔗 Webhook URLs for External Apps</h3>
          
          <div className="webhook-urls">
            <div className="webhook-url-item">
              <h4>📝 Form Submissions</h4>
              <div className="webhook-url">
                <code>http://localhost:3001/api/webhook</code>
                <button 
                  onClick={() => navigator.clipboard.writeText('http://localhost:3001/api/webhook')}
                  className="copy-btn"
                >
                  📋 Copy
                </button>
              </div>
              <p className="webhook-description">
                Send form submission data to this URL.
              </p>
            </div>

            <div className="webhook-url-item">
              <h4>🔔 Notifications</h4>
              <div className="webhook-url">
                <code>http://localhost:3001/webhook/notifications</code>
                <button 
                  onClick={() => navigator.clipboard.writeText('http://localhost:3001/webhook/notifications')}
                  className="copy-btn"
                >
                  📋 Copy
                </button>
              </div>
              <p className="webhook-description">
                Send notification messages to this URL.
              </p>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="notifications-section">
          <h3>🔔 Notifications ({notifications.length})</h3>
          
          {loading ? (
            <div className="loading">Loading notifications...</div>
          ) : notifications.length === 0 ? (
            <div className="no-notifications">
              <p>📭 No notifications yet.</p>
              <p>Submit a form from your external app to see notifications here!</p>
            </div>
          ) : (
            <div className="notifications-list">
              {notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`notification-item ${!notification.read ? 'unread' : ''}`}
                  onClick={() => !notification.read && markAsRead(notification.id)}
                >
                  <div className="notification-icon">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="notification-content">
                    <h4>{notification.title}</h4>
                    <p>{notification.message}</p>
                    <div className="notification-meta">
                      <span className="notification-source">
                        From: {notification.source}
                      </span>
                      <span className="notification-time">
                        {formatTime(notification.timestamp)}
                      </span>
                    </div>
                    {notification.data && (
                      <div className="notification-data">
                        <strong>Form Data:</strong>
                        <pre>{JSON.stringify(notification.data, null, 2)}</pre>
                      </div>
                    )}
                  </div>
                  {!notification.read && <div className="unread-indicator"></div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
