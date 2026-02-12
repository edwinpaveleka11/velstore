'use client';

import { useState } from 'react';
import { User, Package, Settings, LogOut, Mail, Phone, MapPin, Edit, CheckCircle, Clock, Truck, Star, Heart } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';

// Mock order data
const mockOrders = [
  {
    id: 'ORD-2024-001',
    date: 'Jan 15, 2025',
    items: [
      { name: 'Premium Wireless Headphones', price: 299.99, qty: 1 },
      { name: 'Wireless Gaming Mouse', price: 89.99, qty: 1 },
    ],
    total: 389.98,
    status: 'delivered' as const,
  },
  {
    id: 'ORD-2024-002',
    date: 'Jan 22, 2025',
    items: [
      { name: 'Running Shoes Elite', price: 149.99, qty: 1 },
      { name: 'Stainless Steel Water Bottle', price: 34.99, qty: 2 },
    ],
    total: 219.97,
    status: 'shipped' as const,
  },
  {
    id: 'ORD-2024-003',
    date: 'Jan 28, 2025',
    items: [
      { name: 'Smart Watch Pro', price: 399.99, qty: 1 },
    ],
    total: 399.99,
    status: 'processing' as const,
  },
  {
    id: 'ORD-2024-004',
    date: 'Feb 1, 2025',
    items: [
      { name: 'Classic Sunglasses', price: 159.99, qty: 1 },
      { name: 'Yoga Mat Premium', price: 49.99, qty: 1 },
    ],
    total: 209.98,
    status: 'pending' as const,
  },
];

type Tab = 'profile' | 'orders' | 'settings';

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  processing: { label: 'Processing', color: 'bg-blue-100 text-blue-700', icon: Clock },
  shipped: { label: 'Shipped', color: 'bg-purple-100 text-purple-700', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: CheckCircle },
};

export default function AccountPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const wishlist = useStore((state) => state.wishlist);
  const cart = useStore((state) => state.cart);
  const user = useStore((state) => state.user);
  const logout = useStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  // Mock user profile - use real user data
  const [profile, setProfile] = useState({
    name: user?.name || 'Alex Johnson',
    email: user?.email || 'alex.johnson@email.com',
    phone: user?.phone || '+1 (555) 123-4567',
    address: user?.address || '123 Main Street, San Francisco, CA 94102',
    avatar: user?.avatar || 'AJ',
  });

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'orders', label: 'Orders', icon: <Package className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const totalSpent = mockOrders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = mockOrders.length;
  const deliveredOrders = mockOrders.filter((o) => o.status === 'delivered').length;

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container-custom py-8">
          <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
          <p className="text-gray-500 mt-1">Manage your profile, orders, and preferences</p>
        </div>
      </div>

      <div className="container-custom py-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            {/* User Card */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg">
                  {profile.avatar}
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">{profile.name}</h2>
                  <p className="text-sm text-gray-500">{profile.email}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900">{totalOrders}</p>
                  <p className="text-xs text-gray-500">Orders</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900">{wishlist.length}</p>
                  <p className="text-xs text-gray-500">Wishlist</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900">{deliveredOrders}</p>
                  <p className="text-xs text-gray-500">Delivered</p>
                </div>
              </div>
            </div>

            {/* Nav Tabs */}
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-all border-b last:border-b-0 ${
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
                <LogOut className="w-4 h-4" />
                Log Out
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white rounded-2xl shadow-sm border p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">Total Spent</span>
                      <span className="bg-green-50 text-green-600 p-1.5 rounded-lg"><Star className="w-4 h-4" /></span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{formatPrice(totalSpent)}</p>
                  </div>
                  <div className="bg-white rounded-2xl shadow-sm border p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">Total Orders</span>
                      <span className="bg-blue-50 text-blue-600 p-1.5 rounded-lg"><Package className="w-4 h-4" /></span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
                  </div>
                  <div className="bg-white rounded-2xl shadow-sm border p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">Wishlist Items</span>
                      <span className="bg-red-50 text-red-600 p-1.5 rounded-lg"><Heart className="w-4 h-4" /></span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{wishlist.length}</p>
                  </div>
                </div>

                {/* Profile Card */}
                <div className="bg-white rounded-2xl shadow-sm border p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-gray-900 text-lg">Personal Information</h3>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                        isEditing
                          ? 'bg-green-50 text-green-600 hover:bg-green-100'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Edit className="w-4 h-4" />
                      {isEditing ? 'Save Changes' : 'Edit Profile'}
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Full Name</label>
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
                          <User className="w-4 h-4 text-gray-400" />
                          {isEditing ? (
                            <input
                              type="text"
                              value={profile.name}
                              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                              className="bg-transparent flex-1 text-sm text-gray-900 focus:outline-none"
                            />
                          ) : (
                            <span className="text-sm text-gray-900">{profile.name}</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Email</label>
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
                          <Mail className="w-4 h-4 text-gray-400" />
                          {isEditing ? (
                            <input
                              type="email"
                              value={profile.email}
                              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                              className="bg-transparent flex-1 text-sm text-gray-900 focus:outline-none"
                            />
                          ) : (
                            <span className="text-sm text-gray-900">{profile.email}</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Phone</label>
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
                          <Phone className="w-4 h-4 text-gray-400" />
                          {isEditing ? (
                            <input
                              type="tel"
                              value={profile.phone}
                              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                              className="bg-transparent flex-1 text-sm text-gray-900 focus:outline-none"
                            />
                          ) : (
                            <span className="text-sm text-gray-900">{profile.phone}</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Address</label>
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          {isEditing ? (
                            <input
                              type="text"
                              value={profile.address}
                              onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                              className="bg-transparent flex-1 text-sm text-gray-900 focus:outline-none"
                            />
                          ) : (
                            <span className="text-sm text-gray-900 truncate">{profile.address}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-lg">Order History</h3>
                  <span className="text-sm text-gray-500">{mockOrders.length} orders</span>
                </div>

                {mockOrders.map((order) => {
                  const status = statusConfig[order.status];
                  const StatusIcon = status.icon;
                  return (
                    <div key={order.id} className="bg-white rounded-2xl shadow-sm border overflow-hidden">
                      {/* Order Header */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b bg-gray-50">
                        <div className="flex items-center gap-4">
                          <div>
                            <p className="font-bold text-gray-900">{order.id}</p>
                            <p className="text-xs text-gray-500">Placed on {order.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${status.color}`}>
                            <StatusIcon className="w-3.5 h-3.5" />
                            {status.label}
                          </span>
                          <span className="font-bold text-gray-900">{formatPrice(order.total)}</span>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="p-5">
                        <div className="space-y-3">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium text-gray-900">{item.name}</p>
                                <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                              </div>
                              <p className="text-sm font-semibold text-gray-900">{formatPrice(item.price * item.qty)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                {/* Notifications */}
                <div className="bg-white rounded-2xl shadow-sm border p-6">
                  <h3 className="font-bold text-gray-900 text-lg mb-5">Notifications</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Email Notifications', desc: 'Receive updates via email' },
                      { label: 'Order Updates', desc: 'Get notified about your order status' },
                      { label: 'Promotional Emails', desc: 'Exclusive deals and offers' },
                      { label: 'Wishlist Alerts', desc: 'Price drops on wishlisted items' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-3 border-b last:border-b-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.label}</p>
                          <p className="text-xs text-gray-500">{item.desc}</p>
                        </div>
                        <button
                          className="relative w-11 h-6 rounded-full transition-colors"
                          onClick={(e) => {
                            const btn = e.currentTarget;
                            const isOn = btn.classList.contains('bg-primary-600');
                            btn.classList.toggle('bg-primary-600', !isOn);
                            btn.classList.toggle('bg-gray-300', isOn);
                            const dot = btn.querySelector('span');
                            dot?.classList.toggle('translate-x-5', !isOn);
                            dot?.classList.toggle('translate-x-0', isOn);
                          }}
                        >
                          <span className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform translate-x-5 bg-primary-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Privacy */}
                <div className="bg-white rounded-2xl shadow-sm border p-6">
                  <h3 className="font-bold text-gray-900 text-lg mb-5">Privacy & Security</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Change Password', desc: 'Update your account password' },
                      { label: 'Two-Factor Authentication', desc: 'Add extra security to your account' },
                      { label: 'Download My Data', desc: 'Export all your account data' },
                    ].map((item, i) => (
                      <button key={i} className="w-full flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-left">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.label}</p>
                          <p className="text-xs text-gray-500">{item.desc}</p>
                        </div>
                        <span className="text-gray-400">→</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-white rounded-2xl shadow-sm border border-red-200 p-6">
                  <h3 className="font-bold text-red-600 text-lg mb-3">Danger Zone</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Once you delete your account, all your data will be permanently removed. This action cannot be undone.
                  </p>
                  <button className="text-sm font-semibold text-red-600 hover:text-red-700 border border-red-200 hover:border-red-400 px-4 py-2 rounded-lg transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
}