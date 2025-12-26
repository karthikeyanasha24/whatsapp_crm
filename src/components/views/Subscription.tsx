import { Check, CreditCard, Calendar } from 'lucide-react';

interface SubscriptionProps {
  currentPlan: string;
}

export default function Subscription({ currentPlan }: SubscriptionProps) {
  const plans = [
    {
      name: 'Free',
      price: '0',
      period: 'forever',
      features: [
        '100 messages/month',
        'Basic auto-replies',
        'Contact management',
        'Message logs',
        'Email support',
      ],
      current: currentPlan === 'free',
    },
    {
      name: 'Pro',
      price: '499',
      period: 'per month',
      popular: true,
      features: [
        'Unlimited messages',
        'Advanced auto-replies',
        'Payment reminders',
        'Invoice generation',
        'Analytics dashboard',
        'Priority support',
        'CRM integrations',
      ],
      current: currentPlan === 'pro',
    },
    {
      name: 'Enterprise',
      price: '2,499',
      period: 'per month',
      features: [
        'Everything in Pro',
        'Multi-agent support',
        'Custom workflows',
        'API access',
        'Dedicated account manager',
        'Custom integrations',
        'White-label options',
      ],
      current: currentPlan === 'enterprise',
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Subscription & Billing</h1>
        <p className="text-gray-600">Manage your subscription and billing information</p>
      </div>

      {currentPlan !== 'free' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Current Plan: <span className="text-emerald-600 capitalize">{currentPlan}</span>
              </h2>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Next billing: Jan 15, 2024</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CreditCard className="h-4 w-4" />
                  <span>•••• 4242</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                Update Payment
              </button>
              <button className="px-4 py-2 border border-red-300 rounded-lg text-red-600 hover:bg-red-50 transition-colors">
                Cancel Plan
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose Your Plan</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-xl border-2 p-6 ${
                plan.popular
                  ? 'border-emerald-600 shadow-lg'
                  : plan.current
                  ? 'border-emerald-400'
                  : 'border-gray-200'
              } ${plan.current ? 'ring-2 ring-emerald-100' : ''}`}
            >
              <div className="flex justify-between items-start mb-4">
                {plan.popular && (
                  <div className="bg-emerald-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                {plan.current && (
                  <div className="bg-emerald-100 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full ml-auto">
                    Current Plan
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">₹{plan.price}</span>
                <span className="text-gray-600 ml-2">{plan.period}</span>
              </div>
              {!plan.current && (
                <button
                  className={`w-full py-3 rounded-lg font-medium transition-colors mb-6 ${
                    plan.popular
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.name === 'Free' ? 'Downgrade' : 'Upgrade'}
                </button>
              )}
              {plan.current && (
                <div className="w-full py-3 rounded-lg font-medium mb-6 bg-gray-100 text-gray-500 text-center">
                  Active
                </div>
              )}
              <ul className="space-y-3">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Billing History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Date</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Description</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Amount</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { date: 'Dec 15, 2023', desc: 'Pro Plan - Monthly', amount: '₹499', status: 'Paid' },
                { date: 'Nov 15, 2023', desc: 'Pro Plan - Monthly', amount: '₹499', status: 'Paid' },
                { date: 'Oct 15, 2023', desc: 'Pro Plan - Monthly', amount: '₹499', status: 'Paid' },
              ].map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{item.date}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{item.desc}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.amount}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
