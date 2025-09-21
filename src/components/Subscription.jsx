import React from 'react'
import { Check, Crown, Zap } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Subscription() {
  const { user, updateSubscription } = useAuth()
  const currentTier = user?.subscriptionTier

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 15,
      period: 'month',
      description: 'Perfect for getting started with AI-powered driving improvement',
      features: [
        'Video Analysis & Feedback',
        'AI-Powered Skill Drills',
        'Progress Tracking',
        'Basic Performance Analytics',
        'Email Support'
      ],
      color: 'emerald',
      icon: Zap
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 30,
      period: 'month',
      description: 'Complete training experience with advanced simulators and scenarios',
      features: [
        'Everything in Basic',
        'Hazard Perception Simulators',
        'Real-World Scenario Modules',
        'Advanced Analytics & Insights',
        'Priority Support',
        'Instructor Matching (Coming Soon)',
        'Custom Training Plans'
      ],
      color: 'purple',
      icon: Crown,
      popular: true
    }
  ]

  const handleSubscriptionChange = (planId) => {
    updateSubscription(planId)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Choose Your Plan</h1>
        <p className="text-xl text-slate-600">
          Select the perfect plan to accelerate your driving skills with AI-powered training
        </p>
      </div>

      {/* Current Plan Status */}
      {currentTier && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-emerald-800">
                Current Plan: {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)}
              </h3>
              <p className="text-emerald-700">
                {currentTier === 'basic' 
                  ? 'You have access to video analysis and skill drills.'
                  : 'You have access to all premium features including simulators and advanced scenarios.'
                }
              </p>
            </div>
            <div className="text-emerald-600">
              <Crown className="w-8 h-8" />
            </div>
          </div>
        </div>
      )}

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrentPlan = currentTier === plan.id
          const colorClasses = {
            emerald: {
              bg: 'bg-emerald-50',
              border: 'border-emerald-200',
              text: 'text-emerald-700',
              button: 'bg-emerald-500 hover:bg-emerald-600'
            },
            purple: {
              bg: 'bg-purple-50',
              border: 'border-purple-200', 
              text: 'text-purple-700',
              button: 'bg-purple-500 hover:bg-purple-600'
            }
          }
          
          const colors = colorClasses[plan.color]
          
          return (
            <div
              key={plan.id}
              className={`relative card transition-all duration-200 ${
                plan.popular ? 'ring-2 ring-purple-500 scale-105' : ''
              } ${isCurrentPlan ? colors.bg + ' ' + colors.border : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <Icon className={`w-12 h-12 mx-auto mb-4 ${colors.text}`} />
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-slate-900">${plan.price}</span>
                  <span className="text-slate-600">/{plan.period}</span>
                </div>
                <p className="text-slate-600">{plan.description}</p>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleSubscriptionChange(plan.id)}
                disabled={isCurrentPlan}
                className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                  isCurrentPlan
                    ? 'bg-slate-100 text-slate-500 cursor-not-allowed'
                    : `${colors.button} text-white`
                }`}
              >
                {isCurrentPlan ? 'Current Plan' : `Upgrade to ${plan.name}`}
              </button>
            </div>
          )
        })}
      </div>

      {/* Feature Comparison */}
      <div className="card">
        <h3 className="text-xl font-semibold text-slate-900 mb-6">Feature Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 text-slate-900">Feature</th>
                <th className="text-center py-3 text-slate-900">Basic</th>
                <th className="text-center py-3 text-slate-900">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 text-slate-700">Video Analysis & Feedback</td>
                <td className="text-center py-3"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                <td className="text-center py-3"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
              </tr>
              <tr>
                <td className="py-3 text-slate-700">AI-Powered Skill Drills</td>
                <td className="text-center py-3"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                <td className="text-center py-3"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
              </tr>
              <tr>
                <td className="py-3 text-slate-700">Hazard Perception Simulators</td>
                <td className="text-center py-3"><span className="text-slate-400">✗</span></td>
                <td className="text-center py-3"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
              </tr>
              <tr>
                <td className="py-3 text-slate-700">Real-World Scenario Modules</td>
                <td className="text-center py-3"><span className="text-slate-400">✗</span></td>
                <td className="text-center py-3"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
              </tr>
              <tr>
                <td className="py-3 text-slate-700">Advanced Analytics</td>
                <td className="text-center py-3"><span className="text-slate-400">Basic</span></td>
                <td className="text-center py-3"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
              </tr>
              <tr>
                <td className="py-3 text-slate-700">Priority Support</td>
                <td className="text-center py-3"><span className="text-slate-400">✗</span></td>
                <td className="text-center py-3"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold text-slate-900 mb-6 text-center">Frequently Asked Questions</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-slate-900 mb-2">Can I cancel anytime?</h4>
              <p className="text-sm text-slate-600">
                Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-slate-900 mb-2">Is my data secure?</h4>
              <p className="text-sm text-slate-600">
                Absolutely. We use industry-standard encryption and never share your personal driving data with third parties.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-slate-900 mb-2">Can I upgrade or downgrade?</h4>
              <p className="text-sm text-slate-600">
                Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades apply at your next billing cycle.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-slate-900 mb-2">Do you offer student discounts?</h4>
              <p className="text-sm text-slate-600">
                Yes! Contact our support team with your student ID for a 25% discount on any plan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}