import React from 'react'
import { X, Check, Crown, Star } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const SubscriptionModal = ({ onClose }) => {
  const { user, updateSubscription } = useUser()

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$15',
      period: 'per month',
      description: 'Perfect for getting started with AI driving feedback',
      features: [
        'Video analysis and feedback',
        'Basic skill drills',
        'Progress tracking',
        'Email support',
        'Mobile app access'
      ],
      buttonText: user.subscriptionTier === 'basic' ? 'Current Plan' : 'Choose Basic',
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$30',
      period: 'per month',
      description: 'Complete driving mastery with advanced features',
      features: [
        'Everything in Basic',
        'Hazard perception simulators',
        'Real-world scenario training',
        'Advanced analytics',
        'Priority support',
        'Instructor matching',
        'Custom practice plans',
        'Video call coaching sessions'
      ],
      buttonText: user.subscriptionTier === 'premium' ? 'Current Plan' : 'Upgrade to Premium',
      popular: true
    }
  ]

  const handleSubscriptionChange = (planId) => {
    updateSubscription(planId)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-primary">Choose Your Plan</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-md">
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          <div className="text-center mb-8">
            <p className="text-gray-600">
              Accelerate your driving skills with AI-powered feedback and personalized training
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {plans.map((plan) => (
              <div 
                key={plan.id}
                className={`relative card border-2 transition-all duration-200 ${
                  plan.popular 
                    ? 'border-accent bg-gradient-to-br from-accent/5 to-primary/5' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <Star className="h-4 w-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className="flex items-center justify-center mb-2">
                    <h3 className="text-xl font-semibold text-primary mr-2">{plan.name}</h3>
                    {plan.id === 'premium' && <Crown className="h-5 w-5 text-accent" />}
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">
                    {plan.price}
                    <span className="text-lg font-normal text-gray-600">/{plan.period.split(' ')[1]}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleSubscriptionChange(plan.id)}
                  disabled={user.subscriptionTier === plan.id}
                  className={`w-full py-3 px-4 rounded-md font-semibold transition-all duration-200 ${
                    user.subscriptionTier === plan.id
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : plan.popular
                        ? 'bg-accent text-white hover:opacity-90'
                        : 'bg-primary text-white hover:opacity-90'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Check className="h-4 w-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center space-x-1">
                <Check className="h-4 w-4 text-green-500" />
                <span>7-day free trial</span>
              </div>
              <div className="flex items-center space-x-1">
                <Check className="h-4 w-4 text-green-500" />
                <span>Money-back guarantee</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 className="font-semibold text-primary mb-2">Why Choose DrivePro AI?</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• AI-powered analysis provides objective, consistent feedback</li>
              <li>• Personalized training adapts to your specific skill level</li>
              <li>• Practice dangerous scenarios safely in simulation</li>
              <li>• Track your progress with detailed analytics and metrics</li>
              <li>• Access to certified driving instructors for expert guidance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionModal