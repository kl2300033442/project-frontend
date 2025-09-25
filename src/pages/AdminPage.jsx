import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, TrendingUp, DollarSign, Target, Eye, CheckCircle, 
  XCircle, AlertTriangle, BarChart3, Settings, FileText
} from 'lucide-react';

const AdminPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Check if user is admin
  if (!user || user.type !== 'admin') {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-red-600 mb-6">
            Access denied. Admin privileges required.
          </p>
          <a
            href="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  const mockStats = {
    totalUsers: 45672,
    activeCampaigns: 1247,
    totalDonations: 2567890,
    pendingReviews: 23
  };

  const mockCampaigns = [
    {
      id: '1',
      title: 'Clean Water for Rural Communities',
      organization: 'Water for All Foundation',
      status: 'active',
      raised: 32500,
      goal: 50000,
      flagged: false
    },
    {
      id: '2',
      title: 'Emergency Food Relief',
      organization: 'Global Relief Network',
      status: 'pending',
      raised: 45200,
      goal: 75000,
      flagged: true
    },
    {
      id: '3',
      title: 'Education Support',
      organization: 'Education First Initiative',
      status: 'active',
      raised: 18750,
      goal: 25000,
      flagged: false
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'campaigns', label: 'Campaigns', icon: Target },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage campaigns, users, and platform operations
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Users</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {mockStats.totalUsers.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Campaigns</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {mockStats.activeCampaigns.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                <Target className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Donations</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(mockStats.totalDonations)}
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                <DollarSign className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Pending Reviews</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {mockStats.pendingReviews}
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-full">
                <AlertTriangle className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  <tab.icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Recent Activity */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Recent Activity
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              Campaign Approved
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Water Relief Campaign
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          2 hours ago
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center">
                          <AlertTriangle className="h-5 w-5 text-yellow-500 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              Campaign Flagged
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Emergency Food Relief
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          4 hours ago
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center">
                          <Users className="h-5 w-5 text-blue-500 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              New Organization
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Hope Foundation registered
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          1 day ago
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      This Month's Performance
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">New Users</span>
                        <span className="font-semibold text-gray-900 dark:text-white">+2,341</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">New Campaigns</span>
                        <span className="font-semibold text-gray-900 dark:text-white">+78</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Total Donations</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(156789)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Success Rate</span>
                        <span className="font-semibold text-gray-900 dark:text-white">94.2%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button className="bg-white/20 hover:bg-white/30 rounded-lg p-3 text-center transition-colors">
                      <Target className="h-6 w-6 mx-auto mb-2" />
                      <span className="text-sm">Review Campaigns</span>
                    </button>
                    <button className="bg-white/20 hover:bg-white/30 rounded-lg p-3 text-center transition-colors">
                      <Users className="h-6 w-6 mx-auto mb-2" />
                      <span className="text-sm">Manage Users</span>
                    </button>
                    <button className="bg-white/20 hover:bg-white/30 rounded-lg p-3 text-center transition-colors">
                      <FileText className="h-6 w-6 mx-auto mb-2" />
                      <span className="text-sm">Generate Report</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Campaigns Tab */}
            {activeTab === 'campaigns' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Campaign Management
                  </h3>
                  <div className="flex space-x-3">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      Export Data
                    </button>
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      Bulk Actions
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Campaign</th>
                        <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Organization</th>
                        <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Progress</th>
                        <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Status</th>
                        <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockCampaigns.map((campaign) => (
                        <tr key={campaign.id} className="border-b border-gray-100 dark:border-gray-700">
                          <td className="py-4">
                            <div className="flex items-center">
                              {campaign.flagged && (
                                <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                              )}
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {campaign.title}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {formatCurrency(campaign.raised)} / {formatCurrency(campaign.goal)}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 text-gray-600 dark:text-gray-400">
                            {campaign.organization}
                          </td>
                          <td className="py-4">
                            <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full"
                                style={{ width: `${(campaign.raised / campaign.goal) * 100}%` }}
                              ></div>
                            </div>
                          </td>
                          <td className="py-4">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              campaign.status === 'active' 
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                                : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                            }`}>
                              {campaign.status}
                            </span>
                          </td>
                          <td className="py-4">
                            <div className="flex space-x-2">
                              <button className="p-1 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                                <Eye className="h-4 w-4" />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-green-600 dark:hover:text-green-400">
                                <CheckCircle className="h-4 w-4" />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                                <XCircle className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Other tabs */}
            {(activeTab === 'users' || activeTab === 'reports' || activeTab === 'settings') && (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full mb-4">
                  {activeTab === 'users' && <Users className="h-8 w-8 text-gray-400" />}
                  {activeTab === 'reports' && <FileText className="h-8 w-8 text-gray-400" />}
                  {activeTab === 'settings' && <Settings className="h-8 w-8 text-gray-400" />}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  This section is under development. More features coming soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;