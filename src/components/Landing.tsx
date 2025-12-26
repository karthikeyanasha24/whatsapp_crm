import { MessageSquare, Zap, Users, BarChart, Check, ArrowRight } from 'lucide-react';

interface LandingProps {
  onGetStarted: () => void;
}

export default function Landing({ onGetStarted }: LandingProps) {
  const features = [
    {
      icon: Zap,
      title: 'Automated Replies',
      description: 'Never miss a customer message with intelligent auto-responses',
    },
    {
      icon: Users,
      title: 'Lead Management',
      description: 'Track and convert leads directly from WhatsApp conversations',
    },
    {
      icon: BarChart,
      title: 'Analytics Dashboard',
      description: 'Get insights on customer engagement and conversion rates',
    },
    {
      icon: MessageSquare,
      title: 'Multi-Agent Support',
      description: 'Manage multiple team members and WhatsApp numbers',
    },
  ];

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
      cta: 'Start Free',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '499',
      period: 'per month',
      features: [
        'Unlimited messages',
        'Advanced auto-replies',
        'Payment reminders',
        'Invoice generation',
        'Analytics dashboard',
        'Priority support',
        'CRM integrations',
      ],
      cta: 'Start Pro Trial',
      highlighted: true,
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
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-8 w-8 text-emerald-600" />
              <span className="font-bold text-xl">WhatsApp CRM</span>
            </div>
            <button
              onClick={onGetStarted}
              className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-medium"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Automate Your WhatsApp Business Communication
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Perfect for Indian small shops and freelancers. Never miss a customer message with intelligent auto-replies, lead tracking, and built-in CRM.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition-colors font-medium text-lg inline-flex items-center space-x-2"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className="text-sm text-gray-500 mt-4">No credit card required • 100 messages free</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Everything You Need to Grow</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
        <p className="text-center text-gray-600 mb-12">Choose the plan that fits your business needs</p>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl border-2 p-8 ${
                plan.highlighted
                  ? 'border-emerald-600 shadow-xl scale-105'
                  : 'border-gray-200'
              }`}
            >
              {plan.highlighted && (
                <div className="bg-emerald-600 text-white text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">₹{plan.price}</span>
                <span className="text-gray-600 ml-2">{plan.period}</span>
              </div>
              <button
                onClick={onGetStarted}
                className={`w-full py-3 rounded-lg font-medium transition-colors mb-6 ${
                  plan.highlighted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </button>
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
      </section>

      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <MessageSquare className="h-6 w-6 text-emerald-600" />
              <span className="font-bold text-lg">WhatsApp CRM</span>
            </div>
            <p className="text-gray-600 text-sm">© 2024 WhatsApp CRM. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
