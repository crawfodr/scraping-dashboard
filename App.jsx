import React, { useState } from 'react';
import { RefreshCw, Power, AlertTriangle, CheckCircle, Clock, XCircle, Play, ChevronDown, ChevronRight, Activity, Search, Filter, Plus, Pencil, Trash2, X, Save, ChevronUp, Mail, Settings, Bell } from 'lucide-react';

// Mock data for 50 sites across 4 categories
const initialSites = [
  // Websites/Inventory (15 sites)
  { id: 1, position: 1, name: 'vAuto Inventory Feed', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T14:30:00Z', lastAttempt: '2024-11-24T14:30:00Z', records: 342, avgRecords: 338, enabled: true, error: null, schedule: 'Every 2 hours', url: 'https://vauto.com/api/feed', alertEmails: 'don@silentpartner.com' },
  { id: 2, position: 2, name: 'HomeNet Export', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T13:00:00Z', lastAttempt: '2024-11-24T13:00:00Z', records: 189, avgRecords: 185, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://homenet.com/export', alertEmails: '' },
  { id: 3, position: 3, name: 'CDK Inventory Sync', category: 'inventory', status: 'failed', lastSuccess: '2024-11-23T18:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 0, avgRecords: 256, enabled: true, error: 'Authentication token expired', schedule: 'Every 2 hours', url: 'https://cdk.com/inventory', alertEmails: 'don@silentpartner.com, dev@silentpartner.com' },
  { id: 4, position: 4, name: 'DealerSocket Feed', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T14:15:00Z', lastAttempt: '2024-11-24T14:15:00Z', records: 423, avgRecords: 420, enabled: true, error: null, schedule: 'Every 2 hours', url: 'https://dealersocket.com/feed', alertEmails: '' },
  { id: 5, position: 5, name: 'Reynolds & Reynolds', category: 'inventory', status: 'stale', lastSuccess: '2024-11-23T08:00:00Z', lastAttempt: '2024-11-24T08:00:00Z', records: 178, avgRecords: 180, enabled: true, error: 'Timeout after 30s', schedule: 'Daily', url: 'https://reyrey.com/data', alertEmails: '' },
  { id: 6, position: 6, name: 'Dealer.com Website', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T12:00:00Z', lastAttempt: '2024-11-24T12:00:00Z', records: 267, avgRecords: 265, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://dealer.com/inventory', alertEmails: '' },
  { id: 7, position: 7, name: 'CarGurus Listings', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T14:45:00Z', lastAttempt: '2024-11-24T14:45:00Z', records: 198, avgRecords: 195, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://cargurus.com/listings', alertEmails: '' },
  { id: 8, position: 8, name: 'AutoTrader Feed', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T13:30:00Z', lastAttempt: '2024-11-24T13:30:00Z', records: 312, avgRecords: 308, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://autotrader.com/feed', alertEmails: '' },
  { id: 9, position: 9, name: 'Cars.com Inventory', category: 'inventory', status: 'running', lastSuccess: '2024-11-24T10:00:00Z', lastAttempt: '2024-11-24T14:50:00Z', records: null, avgRecords: 245, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://cars.com/inventory', alertEmails: '' },
  { id: 10, position: 10, name: 'TrueCar Listings', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T14:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 156, avgRecords: 152, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://truecar.com/listings', alertEmails: '' },
  { id: 11, position: 11, name: 'Edmunds Inventory', category: 'inventory', status: 'disabled', lastSuccess: '2024-11-20T12:00:00Z', lastAttempt: '2024-11-20T12:00:00Z', records: 134, avgRecords: 140, enabled: false, error: null, schedule: 'Every 6 hours', url: 'https://edmunds.com/inventory', alertEmails: '' },
  { id: 12, position: 12, name: 'KBB Instant Cash', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T11:00:00Z', lastAttempt: '2024-11-24T11:00:00Z', records: 89, avgRecords: 85, enabled: true, error: null, schedule: 'Every 8 hours', url: 'https://kbb.com/ico', alertEmails: '' },
  { id: 13, position: 13, name: 'Dealertrack DMS', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T14:20:00Z', lastAttempt: '2024-11-24T14:20:00Z', records: 478, avgRecords: 472, enabled: true, error: null, schedule: 'Every 2 hours', url: 'https://dealertrack.com/dms', alertEmails: '' },
  { id: 14, position: 14, name: 'Tekion Inventory', category: 'inventory', status: 'success', lastSuccess: '2024-11-24T13:45:00Z', lastAttempt: '2024-11-24T13:45:00Z', records: 234, avgRecords: 230, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://tekion.com/inventory', alertEmails: '' },
  { id: 15, position: 15, name: 'Lotlinx Feed', category: 'inventory', status: 'failed', lastSuccess: '2024-11-24T06:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 0, avgRecords: 167, enabled: true, error: 'Rate limited - 429 response', schedule: 'Every 4 hours', url: 'https://lotlinx.com/feed', alertEmails: 'don@silentpartner.com' },
  
  // Service Scheduling (12 sites)
  { id: 16, position: 1, name: 'Xtime Scheduler', category: 'service', status: 'success', lastSuccess: '2024-11-24T14:40:00Z', lastAttempt: '2024-11-24T14:40:00Z', records: 45, avgRecords: 42, enabled: true, error: null, schedule: 'Every hour', url: 'https://xtime.com/scheduler', alertEmails: '' },
  { id: 17, position: 2, name: 'CDK Service Lane', category: 'service', status: 'success', lastSuccess: '2024-11-24T14:30:00Z', lastAttempt: '2024-11-24T14:30:00Z', records: 67, avgRecords: 65, enabled: true, error: null, schedule: 'Every hour', url: 'https://cdk.com/service', alertEmails: '' },
  { id: 18, position: 3, name: 'DealerSocket Service', category: 'service', status: 'failed', lastSuccess: '2024-11-24T10:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 0, avgRecords: 38, enabled: true, error: 'Connection refused', schedule: 'Every hour', url: 'https://dealersocket.com/service', alertEmails: 'don@silentpartner.com' },
  { id: 19, position: 4, name: 'Time Highway', category: 'service', status: 'success', lastSuccess: '2024-11-24T14:15:00Z', lastAttempt: '2024-11-24T14:15:00Z', records: 23, avgRecords: 25, enabled: true, error: null, schedule: 'Every hour', url: 'https://timehighway.com/api', alertEmails: '' },
  { id: 20, position: 5, name: 'MyKaarma', category: 'service', status: 'success', lastSuccess: '2024-11-24T14:45:00Z', lastAttempt: '2024-11-24T14:45:00Z', records: 56, avgRecords: 54, enabled: true, error: null, schedule: 'Every hour', url: 'https://mykaarma.com/api', alertEmails: '' },
  { id: 21, position: 6, name: 'ScheduleAny', category: 'service', status: 'stale', lastSuccess: '2024-11-23T22:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 12, avgRecords: 15, enabled: true, error: 'Selector not found: .apt-time', schedule: 'Every 2 hours', url: 'https://scheduleany.com', alertEmails: '' },
  { id: 22, position: 7, name: 'Dealer-FX', category: 'service', status: 'success', lastSuccess: '2024-11-24T13:00:00Z', lastAttempt: '2024-11-24T13:00:00Z', records: 34, avgRecords: 32, enabled: true, error: null, schedule: 'Every 2 hours', url: 'https://dealer-fx.com/api', alertEmails: '' },
  { id: 23, position: 8, name: 'AutoPoint', category: 'service', status: 'success', lastSuccess: '2024-11-24T14:30:00Z', lastAttempt: '2024-11-24T14:30:00Z', records: 29, avgRecords: 28, enabled: true, error: null, schedule: 'Every 2 hours', url: 'https://autopoint.com/service', alertEmails: '' },
  { id: 24, position: 9, name: 'NCC Service', category: 'service', status: 'success', lastSuccess: '2024-11-24T12:00:00Z', lastAttempt: '2024-11-24T12:00:00Z', records: 41, avgRecords: 40, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://nccservice.com/api', alertEmails: '' },
  { id: 25, position: 10, name: 'UpdatePromise', category: 'service', status: 'running', lastSuccess: '2024-11-24T13:00:00Z', lastAttempt: '2024-11-24T14:52:00Z', records: null, avgRecords: 19, enabled: true, error: null, schedule: 'Every 2 hours', url: 'https://updatepromise.com/api', alertEmails: '' },
  { id: 26, position: 11, name: 'Kimoby Service', category: 'service', status: 'success', lastSuccess: '2024-11-24T14:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 37, avgRecords: 35, enabled: true, error: null, schedule: 'Every 2 hours', url: 'https://kimoby.com/service', alertEmails: '' },
  { id: 27, position: 12, name: 'Fixed Ops Digital', category: 'service', status: 'disabled', lastSuccess: '2024-11-18T12:00:00Z', lastAttempt: '2024-11-18T12:00:00Z', records: 22, avgRecords: 24, enabled: false, error: null, schedule: 'Every 2 hours', url: 'https://fixedopsdigital.com/api', alertEmails: '' },
  
  // Review Sites (15 sites)
  { id: 28, position: 1, name: 'Google Business Reviews', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T14:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 127, avgRecords: 125, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://google.com/business', alertEmails: 'don@silentpartner.com' },
  { id: 29, position: 2, name: 'Facebook Page Reviews', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T14:30:00Z', lastAttempt: '2024-11-24T14:30:00Z', records: 89, avgRecords: 87, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://facebook.com/pages', alertEmails: '' },
  { id: 30, position: 3, name: 'DealerRater', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T12:00:00Z', lastAttempt: '2024-11-24T12:00:00Z', records: 234, avgRecords: 230, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://dealerrater.com', alertEmails: '' },
  { id: 31, position: 4, name: 'Cars.com Reviews', category: 'reviews', status: 'failed', lastSuccess: '2024-11-24T06:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 0, avgRecords: 156, enabled: true, error: 'CAPTCHA detected', schedule: 'Every 6 hours', url: 'https://cars.com/reviews', alertEmails: 'don@silentpartner.com' },
  { id: 32, position: 5, name: 'Yelp', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T14:15:00Z', lastAttempt: '2024-11-24T14:15:00Z', records: 67, avgRecords: 65, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://yelp.com/biz', alertEmails: '' },
  { id: 33, position: 6, name: 'CarGurus Reviews', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T13:00:00Z', lastAttempt: '2024-11-24T13:00:00Z', records: 178, avgRecords: 175, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://cargurus.com/reviews', alertEmails: '' },
  { id: 34, position: 7, name: 'Edmunds Reviews', category: 'reviews', status: 'stale', lastSuccess: '2024-11-23T14:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 45, avgRecords: 48, enabled: true, error: 'Page structure changed', schedule: 'Every 6 hours', url: 'https://edmunds.com/reviews', alertEmails: '' },
  { id: 35, position: 8, name: 'BBB Reviews', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T10:00:00Z', lastAttempt: '2024-11-24T10:00:00Z', records: 23, avgRecords: 22, enabled: true, error: null, schedule: 'Daily', url: 'https://bbb.org/reviews', alertEmails: '' },
  { id: 36, position: 9, name: 'Trustpilot', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T14:45:00Z', lastAttempt: '2024-11-24T14:45:00Z', records: 89, avgRecords: 86, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://trustpilot.com', alertEmails: '' },
  { id: 37, position: 10, name: 'SureCritic', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T12:00:00Z', lastAttempt: '2024-11-24T12:00:00Z', records: 134, avgRecords: 130, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://surecritic.com', alertEmails: '' },
  { id: 38, position: 11, name: 'Birdeye Aggregate', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T14:30:00Z', lastAttempt: '2024-11-24T14:30:00Z', records: 456, avgRecords: 450, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://birdeye.com/api', alertEmails: '' },
  { id: 39, position: 12, name: 'Reputation.com Feed', category: 'reviews', status: 'running', lastSuccess: '2024-11-24T10:00:00Z', lastAttempt: '2024-11-24T14:53:00Z', records: null, avgRecords: 312, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://reputation.com/feed', alertEmails: '' },
  { id: 40, position: 13, name: 'Podium Reviews', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T13:00:00Z', lastAttempt: '2024-11-24T13:00:00Z', records: 78, avgRecords: 75, enabled: true, error: null, schedule: 'Every 6 hours', url: 'https://podium.com/reviews', alertEmails: '' },
  { id: 41, position: 14, name: 'Customer Lobby', category: 'reviews', status: 'disabled', lastSuccess: '2024-11-15T12:00:00Z', lastAttempt: '2024-11-15T12:00:00Z', records: 34, avgRecords: 36, enabled: false, error: null, schedule: 'Every 6 hours', url: 'https://customerlobby.com', alertEmails: '' },
  { id: 42, position: 15, name: 'ReviewTrackers', category: 'reviews', status: 'success', lastSuccess: '2024-11-24T14:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 267, avgRecords: 262, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://reviewtrackers.com/api', alertEmails: '' },
  
  // Other (8 sites)
  { id: 43, position: 1, name: 'OEM Portal - Ford', category: 'other', status: 'success', lastSuccess: '2024-11-24T08:00:00Z', lastAttempt: '2024-11-24T08:00:00Z', records: 12, avgRecords: 12, enabled: true, error: null, schedule: 'Daily', url: 'https://fordportal.com', alertEmails: '' },
  { id: 44, position: 2, name: 'OEM Portal - Toyota', category: 'other', status: 'success', lastSuccess: '2024-11-24T07:00:00Z', lastAttempt: '2024-11-24T07:00:00Z', records: 8, avgRecords: 8, enabled: true, error: null, schedule: 'Daily', url: 'https://toyotaportal.com', alertEmails: '' },
  { id: 45, position: 3, name: 'OEM Portal - Honda', category: 'other', status: 'failed', lastSuccess: '2024-11-22T08:00:00Z', lastAttempt: '2024-11-24T08:00:00Z', records: 0, avgRecords: 10, enabled: true, error: 'MFA required - token expired', schedule: 'Daily', url: 'https://hondaportal.com', alertEmails: 'don@silentpartner.com' },
  { id: 46, position: 4, name: 'NADA Guides', category: 'other', status: 'success', lastSuccess: '2024-11-24T06:00:00Z', lastAttempt: '2024-11-24T06:00:00Z', records: 5200, avgRecords: 5150, enabled: true, error: null, schedule: 'Daily', url: 'https://nadaguides.com/api', alertEmails: '' },
  { id: 47, position: 5, name: 'Black Book Values', category: 'other', status: 'success', lastSuccess: '2024-11-24T05:00:00Z', lastAttempt: '2024-11-24T05:00:00Z', records: 4800, avgRecords: 4750, enabled: true, error: null, schedule: 'Daily', url: 'https://blackbook.com/api', alertEmails: '' },
  { id: 48, position: 6, name: 'Manheim Auction', category: 'other', status: 'stale', lastSuccess: '2024-11-22T12:00:00Z', lastAttempt: '2024-11-24T12:00:00Z', records: 89, avgRecords: 95, enabled: true, error: 'Session expired', schedule: 'Every 12 hours', url: 'https://manheim.com/auction', alertEmails: '' },
  { id: 49, position: 7, name: 'CarFax History', category: 'other', status: 'success', lastSuccess: '2024-11-24T14:00:00Z', lastAttempt: '2024-11-24T14:00:00Z', records: 156, avgRecords: 150, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://carfax.com/api', alertEmails: '' },
  { id: 50, position: 8, name: 'AutoCheck Reports', category: 'other', status: 'success', lastSuccess: '2024-11-24T13:00:00Z', lastAttempt: '2024-11-24T13:00:00Z', records: 142, avgRecords: 138, enabled: true, error: null, schedule: 'Every 4 hours', url: 'https://autocheck.com/api', alertEmails: '' },
];

const categoryConfig = {
  inventory: { label: 'Websites / Inventory', color: 'blue', icon: '🚗' },
  service: { label: 'Service Scheduling', color: 'purple', icon: '🔧' },
  reviews: { label: 'Review Sites', color: 'amber', icon: '⭐' },
  other: { label: 'Other', color: 'slate', icon: '📦' }
};

const scheduleOptions = [
  'Every 15 minutes',
  'Every 30 minutes',
  'Every hour',
  'Every 2 hours',
  'Every 4 hours',
  'Every 6 hours',
  'Every 8 hours',
  'Every 12 hours',
  'Daily',
  'Weekly'
];

const StatusBadge = ({ status }) => {
  const config = {
    success: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle, label: 'Success' },
    failed: { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle, label: 'Failed' },
    stale: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: AlertTriangle, label: 'Stale' },
    running: { bg: 'bg-blue-100', text: 'text-blue-800', icon: RefreshCw, label: 'Running' },
    disabled: { bg: 'bg-gray-100', text: 'text-gray-500', icon: Power, label: 'Disabled' }
  };
  const { bg, text, icon: Icon, label } = config[status] || config.disabled;
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${bg} ${text}`}>
      <Icon size={12} className={status === 'running' ? 'animate-spin' : ''} />
      {label}
    </span>
  );
};

const formatTimeAgo = (timestamp) => {
  if (!timestamp) return 'Never';
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
};

// Modal Component
const Modal = ({ isOpen, onClose, title, children, size = 'default' }) => {
  if (!isOpen) return null;
  
  const sizeClasses = {
    default: 'max-w-lg',
    large: 'max-w-2xl'
  };
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
      <div className="flex min-h-full items-center justify-center p-4">
        <div className={`relative bg-white rounded-xl shadow-xl ${sizeClasses[size]} w-full max-h-[90vh] overflow-y-auto`}>
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <div className="p-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// Delete Confirmation Modal
const DeleteModal = ({ isOpen, onClose, site, onConfirm }) => {
  if (!isOpen || !site) return null;
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Site">
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg">
          <AlertTriangle className="text-red-600 flex-shrink-0" size={24} />
          <div>
            <p className="font-medium text-red-900">Are you sure you want to delete this site?</p>
            <p className="text-sm text-red-700 mt-1">This action cannot be undone.</p>
          </div>
        </div>
        
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="font-medium text-gray-900">{site.name}</p>
          <p className="text-sm text-gray-500">{site.url}</p>
          <p className="text-sm text-gray-500">{categoryConfig[site.category]?.label}</p>
        </div>
        
        <div className="flex gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm(site.id);
              onClose();
            }}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            Delete Site
          </button>
        </div>
      </div>
    </Modal>
  );
};

// Global Alert Settings Modal
const AlertSettingsModal = ({ isOpen, onClose, globalEmails, onSave }) => {
  const [emails, setEmails] = useState(globalEmails);
  
  React.useEffect(() => {
    setEmails(globalEmails);
  }, [globalEmails, isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Global Alert Settings" size="large">
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
          <Bell className="text-blue-600 flex-shrink-0" size={24} />
          <div>
            <p className="font-medium text-blue-900">Default Alert Recipients</p>
            <p className="text-sm text-blue-700 mt-1">These emails will receive alerts for all sites that don't have custom alert emails configured.</p>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Global Alert Emails
          </label>
          <input
            type="text"
            value={emails}
            onChange={(e) => setEmails(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="email1@example.com, email2@example.com"
          />
          <p className="text-xs text-gray-500 mt-1">Separate multiple emails with commas</p>
        </div>
        
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm font-medium text-gray-700 mb-2">Alert Triggers:</p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Scrape failures (after 2 consecutive failures)</li>
            <li>• Stale data (no successful scrape within threshold)</li>
            <li>• Record count anomalies (±20% from average)</li>
          </ul>
        </div>
        
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onSave(emails);
              onClose();
            }}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Save size={16} />
            Save Settings
          </button>
        </div>
      </div>
    </Modal>
  );
};

// Add/Edit Form Modal
const SiteFormModal = ({ isOpen, onClose, site, onSave, isEdit }) => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    category: 'inventory',
    schedule: 'Every 4 hours',
    enabled: true,
    avgRecords: 0,
    alertEmails: ''
  });
  
  React.useEffect(() => {
    if (site && isEdit) {
      setFormData({
        name: site.name,
        url: site.url || '',
        category: site.category,
        schedule: site.schedule,
        enabled: site.enabled,
        avgRecords: site.avgRecords,
        alertEmails: site.alertEmails || ''
      });
    } else {
      setFormData({
        name: '',
        url: '',
        category: 'inventory',
        schedule: 'Every 4 hours',
        enabled: true,
        avgRecords: 0,
        alertEmails: ''
      });
    }
  }, [site, isEdit, isOpen]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...site,
      ...formData,
      id: site?.id || Date.now(),
      position: site?.position || 999,
      status: formData.enabled ? (site?.status === 'disabled' ? 'success' : (site?.status || 'success')) : 'disabled',
      lastSuccess: site?.lastSuccess || null,
      lastAttempt: site?.lastAttempt || null,
      records: site?.records || null,
      error: site?.error || null
    });
    onClose();
  };
  
  if (!isOpen) return null;
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Site' : 'Add New Site'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Site Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Google Business Reviews"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">URL *</label>
          <input
            type="url"
            required
            value={formData.url}
            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://example.com/api"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {Object.entries(categoryConfig).map(([key, { label, icon }]) => (
                <option key={key} value={key}>{icon} {label}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Schedule *</label>
            <select
              value={formData.schedule}
              onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {scheduleOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Expected Records (avg)</label>
          <input
            type="number"
            min="0"
            value={formData.avgRecords}
            onChange={(e) => setFormData({ ...formData, avgRecords: parseInt(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
          />
          <p className="text-xs text-gray-500 mt-1">Used to detect anomalies in scrape results</p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <span className="flex items-center gap-2">
              <Mail size={14} />
              Alert Emails
            </span>
          </label>
          <input
            type="text"
            value={formData.alertEmails}
            onChange={(e) => setFormData({ ...formData, alertEmails: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="email1@example.com, email2@example.com"
          />
          <p className="text-xs text-gray-500 mt-1">Separate multiple emails with commas. Leave blank to use global defaults.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="enabled"
            checked={formData.enabled}
            onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
          />
          <label htmlFor="enabled" className="text-sm font-medium text-gray-700">
            Enable scraper immediately
          </label>
        </div>
        
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Save size={16} />
            {isEdit ? 'Save Changes' : 'Add Site'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

const SummaryCard = ({ category, sites, onClick, isSelected }) => {
  const config = categoryConfig[category];
  const total = sites.length;
  const healthy = sites.filter(s => s.status === 'success').length;
  const failed = sites.filter(s => s.status === 'failed').length;
  const stale = sites.filter(s => s.status === 'stale').length;
  const running = sites.filter(s => s.status === 'running').length;
  
  const enabledSites = sites.filter(s => s.enabled).length;
  const healthPercent = enabledSites > 0 ? Math.round((healthy / enabledSites) * 100) : 0;
  
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-xl p-5 shadow-sm border-2 cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-100'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{config.icon}</span>
          <h3 className="font-semibold text-gray-900">{config.label}</h3>
        </div>
        <span className="text-2xl font-bold text-gray-900">{total}</span>
      </div>
      
      <div className="flex items-center gap-4 text-sm">
        <span className="flex items-center gap-1 text-green-600">
          <CheckCircle size={14} /> {healthy}
        </span>
        {failed > 0 && (
          <span className="flex items-center gap-1 text-red-600">
            <XCircle size={14} /> {failed}
          </span>
        )}
        {stale > 0 && (
          <span className="flex items-center gap-1 text-yellow-600">
            <AlertTriangle size={14} /> {stale}
          </span>
        )}
        {running > 0 && (
          <span className="flex items-center gap-1 text-blue-600">
            <RefreshCw size={14} className="animate-spin" /> {running}
          </span>
        )}
      </div>
      
      <div className="mt-3">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Health</span>
          <span>{healthPercent}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all ${healthPercent >= 80 ? 'bg-green-500' : healthPercent >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
            style={{ width: `${healthPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const SiteRow = ({ site, onToggle, onRunNow, onEdit, onDelete, onMoveUp, onMoveDown, isFirst, isLast, showPosition }) => {
  const recordsDiff = site.records !== null ? site.records - site.avgRecords : null;
  const recordsAlert = recordsDiff !== null && Math.abs(recordsDiff) > site.avgRecords * 0.2;
  const hasAlerts = site.alertEmails && site.alertEmails.trim().length > 0;
  
  return (
    <tr className={`border-b border-gray-100 hover:bg-gray-50 ${!site.enabled ? 'opacity-50' : ''}`}>
      {showPosition && (
        <td className="py-3 px-2 w-16">
          <div className="flex flex-col items-center gap-0.5">
            <button
              onClick={() => onMoveUp(site.id)}
              disabled={isFirst}
              className="p-1 rounded text-gray-400 hover:bg-gray-200 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              title="Move up"
            >
              <ChevronUp size={14} />
            </button>
            <span className="text-xs font-medium text-gray-500 w-6 text-center">{site.position}</span>
            <button
              onClick={() => onMoveDown(site.id)}
              disabled={isLast}
              className="p-1 rounded text-gray-400 hover:bg-gray-200 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              title="Move down"
            >
              <ChevronDown size={14} />
            </button>
          </div>
        </td>
      )}
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <div className="font-medium text-gray-900">{site.name}</div>
          {hasAlerts && (
            <Mail size={14} className="text-blue-500" title={`Alerts: ${site.alertEmails}`} />
          )}
        </div>
        <div className="text-xs text-gray-500">{site.schedule}</div>
      </td>
      <td className="py-3 px-4">
        <StatusBadge status={site.enabled ? site.status : 'disabled'} />
      </td>
      <td className="py-3 px-4">
        <div className="text-sm text-gray-900">{formatTimeAgo(site.lastSuccess)}</div>
        {site.lastAttempt !== site.lastSuccess && site.status !== 'running' && (
          <div className="text-xs text-gray-500">Tried {formatTimeAgo(site.lastAttempt)}</div>
        )}
      </td>
      <td className="py-3 px-4">
        {site.records !== null ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-900">{site.records.toLocaleString()}</span>
            {recordsAlert && (
              <span className={`text-xs ${recordsDiff > 0 ? 'text-green-600' : 'text-red-600'}`}>
                ({recordsDiff > 0 ? '+' : ''}{recordsDiff})
              </span>
            )}
          </div>
        ) : (
          <span className="text-sm text-gray-400">—</span>
        )}
        <div className="text-xs text-gray-500">avg: {site.avgRecords}</div>
      </td>
      <td className="py-3 px-4 max-w-xs">
        {site.error ? (
          <div className="text-xs text-red-600 truncate" title={site.error}>
            {site.error}
          </div>
        ) : (
          <span className="text-xs text-gray-400">—</span>
        )}
      </td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onRunNow(site.id)}
            disabled={site.status === 'running' || !site.enabled}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="Run Now"
          >
            <Play size={16} />
          </button>
          <button
            onClick={() => onEdit(site)}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            title="Edit"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={() => onToggle(site.id)}
            className={`p-1.5 rounded-lg transition-colors ${
              site.enabled 
                ? 'text-green-600 hover:bg-green-50' 
                : 'text-gray-400 hover:bg-gray-100'
            }`}
            title={site.enabled ? 'Disable' : 'Enable'}
          >
            <Power size={16} />
          </button>
          <button
            onClick={() => onDelete(site)}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default function ScrapingDashboard() {
  const [sites, setSites] = useState(initialSites);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [globalAlertEmails, setGlobalAlertEmails] = useState('don@silentpartner.com');
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAlertSettingsOpen, setIsAlertSettingsOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState(null);
  
  const handleToggle = (id) => {
    setSites(sites.map(site => 
      site.id === id ? { ...site, enabled: !site.enabled, status: !site.enabled ? site.status : 'disabled' } : site
    ));
  };
  
  const handleRunNow = (id) => {
    setSites(sites.map(site =>
      site.id === id ? { ...site, status: 'running', lastAttempt: new Date().toISOString() } : site
    ));
    // Simulate completion after 3 seconds
    setTimeout(() => {
      setSites(prev => prev.map(site =>
        site.id === id ? { 
          ...site, 
          status: 'success', 
          lastSuccess: new Date().toISOString(),
          records: site.avgRecords + Math.floor(Math.random() * 10) - 5,
          error: null
        } : site
      ));
    }, 3000);
  };
  
  const handleRunAllFailed = () => {
    const failedIds = sites.filter(s => s.status === 'failed' && s.enabled).map(s => s.id);
    failedIds.forEach(id => handleRunNow(id));
  };
  
  const handleAddSite = (newSite) => {
    // Find the max position in the category
    const categorySites = sites.filter(s => s.category === newSite.category);
    const maxPosition = categorySites.length > 0 
      ? Math.max(...categorySites.map(s => s.position)) 
      : 0;
    setSites([...sites, { ...newSite, id: Date.now(), position: maxPosition + 1 }]);
  };
  
  const handleEditSite = (updatedSite) => {
    setSites(sites.map(site => site.id === updatedSite.id ? updatedSite : site));
  };
  
  const handleDeleteSite = (id) => {
    const siteToDelete = sites.find(s => s.id === id);
    if (!siteToDelete) return;
    
    // Remove the site and reorder positions within the same category
    const newSites = sites
      .filter(site => site.id !== id)
      .map(site => {
        if (site.category === siteToDelete.category && site.position > siteToDelete.position) {
          return { ...site, position: site.position - 1 };
        }
        return site;
      });
    setSites(newSites);
  };
  
  const handleMoveUp = (id) => {
    const site = sites.find(s => s.id === id);
    if (!site || site.position <= 1) return;
    
    setSites(sites.map(s => {
      if (s.id === id) {
        return { ...s, position: s.position - 1 };
      }
      if (s.category === site.category && s.position === site.position - 1) {
        return { ...s, position: s.position + 1 };
      }
      return s;
    }));
  };
  
  const handleMoveDown = (id) => {
    const site = sites.find(s => s.id === id);
    if (!site) return;
    
    const categorySites = sites.filter(s => s.category === site.category);
    const maxPosition = Math.max(...categorySites.map(s => s.position));
    if (site.position >= maxPosition) return;
    
    setSites(sites.map(s => {
      if (s.id === id) {
        return { ...s, position: s.position + 1 };
      }
      if (s.category === site.category && s.position === site.position + 1) {
        return { ...s, position: s.position - 1 };
      }
      return s;
    }));
  };
  
  const openEditModal = (site) => {
    setSelectedSite(site);
    setIsEditModalOpen(true);
  };
  
  const openDeleteModal = (site) => {
    setSelectedSite(site);
    setIsDeleteModalOpen(true);
  };
  
  const categories = ['inventory', 'service', 'reviews', 'other'];
  
  const filteredSites = sites
    .filter(site => {
      const matchesCategory = !selectedCategory || site.category === selectedCategory;
      const matchesSearch = site.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || site.status === statusFilter || 
        (statusFilter === 'issues' && ['failed', 'stale'].includes(site.status));
      return matchesCategory && matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      // Sort by category first, then by position
      if (a.category !== b.category) {
        return categories.indexOf(a.category) - categories.indexOf(b.category);
      }
      return a.position - b.position;
    });
  
  const failedCount = sites.filter(s => s.status === 'failed' && s.enabled).length;
  const runningCount = sites.filter(s => s.status === 'running').length;
  const sitesWithAlerts = sites.filter(s => s.alertEmails && s.alertEmails.trim().length > 0).length;
  
  // Check if we're filtering to a single category (for showing position column)
  const showPositionColumn = selectedCategory !== null;
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="text-blue-600" size={28} />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Scraping Dashboard</h1>
                <p className="text-sm text-gray-500">{sites.length} sites monitored</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {runningCount > 0 && (
                <span className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm">
                  <RefreshCw size={14} className="animate-spin" />
                  {runningCount} running
                </span>
              )}
              {failedCount > 0 && (
                <button
                  onClick={handleRunAllFailed}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  <RefreshCw size={14} />
                  Retry {failedCount} Failed
                </button>
              )}
              <button
                onClick={() => setIsAlertSettingsOpen(true)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                title={`${sitesWithAlerts} sites with custom alerts`}
              >
                <Bell size={16} />
                Alerts
              </button>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <Plus size={16} />
                Add Site
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {categories.map(cat => (
            <SummaryCard
              key={cat}
              category={cat}
              sites={sites.filter(s => s.category === cat)}
              onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
              isSelected={selectedCategory === cat}
            />
          ))}
        </div>
        
        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="p-4 flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search sites..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="issues">Issues Only</option>
                <option value="success">Success</option>
                <option value="failed">Failed</option>
                <option value="stale">Stale</option>
                <option value="running">Running</option>
              </select>
            </div>
            {selectedCategory && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  Showing: <span className="font-medium">{categoryConfig[selectedCategory].label}</span>
                </span>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="px-2 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors"
                >
                  Clear
                </button>
              </div>
            )}
            {showPositionColumn && (
              <div className="text-sm text-gray-500 flex items-center gap-1">
                <ChevronUp size={14} />
                <ChevronDown size={14} />
                Use arrows to reorder
              </div>
            )}
          </div>
        </div>
        
        {/* Sites Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {showPositionColumn && (
                    <th className="text-center py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">Order</th>
                  )}
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Site</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Success</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Records</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Error</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSites.map((site, index) => {
                  const categorySites = filteredSites.filter(s => s.category === site.category);
                  const categoryIndex = categorySites.findIndex(s => s.id === site.id);
                  const isFirst = categoryIndex === 0;
                  const isLast = categoryIndex === categorySites.length - 1;
                  
                  return (
                    <SiteRow 
                      key={site.id} 
                      site={site} 
                      onToggle={handleToggle}
                      onRunNow={handleRunNow}
                      onEdit={openEditModal}
                      onDelete={openDeleteModal}
                      onMoveUp={handleMoveUp}
                      onMoveDown={handleMoveDown}
                      isFirst={isFirst}
                      isLast={isLast}
                      showPosition={showPositionColumn}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {filteredSites.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              No sites match your filters
            </div>
          )}
        </div>
        
        {/* Footer Stats */}
        <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
          <span>Showing {filteredSites.length} of {sites.length} sites</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Mail size={14} />
              {sitesWithAlerts} sites with custom alerts
            </span>
            <span>Last refresh: Just now</span>
          </div>
        </div>
      </main>
      
      {/* Modals */}
      <SiteFormModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddSite}
        isEdit={false}
      />
      
      <SiteFormModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedSite(null);
        }}
        site={selectedSite}
        onSave={handleEditSite}
        isEdit={true}
      />
      
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedSite(null);
        }}
        site={selectedSite}
        onConfirm={handleDeleteSite}
      />
      
      <AlertSettingsModal
        isOpen={isAlertSettingsOpen}
        onClose={() => setIsAlertSettingsOpen(false)}
        globalEmails={globalAlertEmails}
        onSave={setGlobalAlertEmails}
      />
    </div>
  );
}
