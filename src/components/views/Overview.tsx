import { TrendingUp, MessageSquare, Users, Zap, IndianRupee } from 'lucide-react';
import { Analytics } from '../../types';

interface OverviewProps {
  analytics: Analytics;
  user: { name: string; plan: string; messagesUsed: number; messageLimit: number };
}

export default function Overview({ analytics, user }: OverviewProps) {
  const stats = [
    {
      name: 'Total Messages',
      value: analytics.totalMessages.toLocaleString(),
      icon: MessageSquare,
      change: '+12%',
      changeType: 'positive',
    },
    {
      name: 'Auto-Replies Sent',
      value: analytics.autoReplies.toLocaleString(),
      icon: Zap,
      change: '+18%',
      changeType: 'positive',
    },
    {
      name: 'Active Contacts',
      value: analytics.activeContacts,
      icon: Users,
      change: '+5%',
      changeType: 'positive',
    },
    {
      name: 'Revenue This Month',
      value: `₹${analytics.revenueThisMonth.toLocaleString()}`,
      icon: IndianRupee,
      change: '+23%',
      changeType: 'positive',
    },
  ];

  const usagePercentage = (user.messagesUsed / user.messageLimit) * 100;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
        <p className="text-gray-600 mt-1">Here's what's happening with your WhatsApp business today</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-emerald-100 p-3 rounded-lg">
                  <Icon className="h-6 w-6 text-emerald-600" />
                </div>
                <span className={`text-sm font-medium ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Message Usage</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">This Month</span>
              <span className="font-medium">
                {user.messagesUsed} / {user.messageLimit === Infinity ? '∞' : user.messageLimit.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-emerald-600 h-3 rounded-full transition-all"
                style={{ width: `${Math.min(usagePercentage, 100)}%` }}
              />
            </div>
            <p className="text-xs text-gray-500">
              {user.messageLimit === Infinity ? 'Unlimited messages on Pro plan' : `${Math.round(100 - usagePercentage)}% remaining`}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Conversion Rate</h2>
          <div className="flex items-end space-x-2 mb-3">
            <span className="text-4xl font-bold text-gray-900">{analytics.conversionRate}%</span>
            <div className="flex items-center text-green-600 mb-2">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium ml-1">+2.5%</span>
            </div>
          </div>
          <p className="text-sm text-gray-600">Lead to customer conversion this month</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'Auto-reply sent', contact: 'Priya Sharma', time: '2 minutes ago', type: 'auto' },
              { action: 'New message received', contact: 'Amit Patel', time: '15 minutes ago', type: 'incoming' },
              { action: 'Invoice sent', contact: 'Sneha Reddy', time: '1 hour ago', type: 'invoice' },
              { action: 'New contact added', contact: 'Vikram Singh', time: '2 hours ago', type: 'contact' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'auto' ? 'bg-emerald-600' :
                    activity.type === 'incoming' ? 'bg-blue-600' :
                    activity.type === 'invoice' ? 'bg-yellow-600' :
                    'bg-gray-600'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.contact}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-6 rounded-xl text-white">
          <h2 className="text-lg font-semibold mb-3">Your Plan</h2>
          <div className="mb-6">
            <span className="text-3xl font-bold capitalize">{user.plan}</span>
            {user.plan === 'pro' && <span className="text-emerald-200 ml-2">₹499/mo</span>}
          </div>
          <button className="w-full bg-white text-emerald-600 py-2 rounded-lg font-medium hover:bg-emerald-50 transition-colors">
            {user.plan === 'free' ? 'Upgrade to Pro' : 'Manage Plan'}
          </button>
        </div>
      </div>
    </div>
  );
}
