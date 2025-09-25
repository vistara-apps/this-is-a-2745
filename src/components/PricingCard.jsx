import React from 'react';
import { Check, Star, Zap } from 'lucide-react';

const PricingCard = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        '3 documents per month',
        'Basic AI summarization',
        'Simple note-taking',
        'Email support'
      ],
      limitations: [
        'Limited upload size (5MB)',
        'Basic outline generation'
      ],
      cta: 'Current Plan',
      popular: false,
      disabled: true
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      description: 'For professionals and researchers',
      features: [
        'Unlimited documents',
        'Advanced AI analysis',
        'Interactive chat with citations',
        'Rich note-taking with linking',
        'Multiple outline formats',
        'Priority support',
        'Export capabilities'
      ],
      cta: 'Upgrade to Pro',
      popular: true,
      disabled: false
    },
    {
      name: 'Team',
      price: '$49',
      period: 'per month',
      description: 'For teams and organizations',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Shared knowledge base',
        'Admin dashboard',
        'Advanced analytics',
        'Custom integrations',
        'Dedicated support'
      ],
      cta: 'Contact Sales',
      popular: false,
      disabled: false
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-text-primary mb-4">
          Choose Your Plan
        </h2>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          Unlock the full power of AI-driven knowledge synthesis and insight generation. 
          Scale your research and content creation capabilities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`bg-surface rounded-xl shadow-card p-8 relative ${
              plan.popular ? 'ring-2 ring-primary' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  Most Popular
                </div>
              </div>
            )}

            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                {plan.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-text-primary">
                  {plan.price}
                </span>
                <span className="text-text-secondary">/{plan.period}</span>
              </div>
              <p className="text-text-secondary">{plan.description}</p>
            </div>

            <div className="space-y-4 mb-8">
              {plan.features.map((feature, featureIndex) => (
                <div key={featureIndex} className="flex items-start gap-3">
                  <div className="bg-green-100 rounded-full p-1 mt-0.5">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-text-primary text-sm">{feature}</span>
                </div>
              ))}
              
              {plan.limitations && plan.limitations.map((limitation, limitIndex) => (
                <div key={limitIndex} className="flex items-start gap-3 opacity-60">
                  <div className="border border-gray-300 rounded-full p-1 mt-0.5">
                    <div className="w-3 h-3" />
                  </div>
                  <span className="text-text-secondary text-sm">{limitation}</span>
                </div>
              ))}
            </div>

            <button
              disabled={plan.disabled}
              className={`w-full py-3 px-6 rounded-lg font-medium transition-all ${
                plan.popular
                  ? 'bg-primary text-white hover:opacity-90'
                  : plan.disabled
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-100 text-text-primary hover:bg-gray-200'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-primary to-accent text-white rounded-xl p-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Zap className="w-6 h-6" />
          <h3 className="text-2xl font-bold">Enterprise Solutions</h3>
        </div>
        <p className="text-lg mb-6 opacity-90">
          Need custom features, on-premise deployment, or handling massive document volumes? 
          We've got you covered.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Schedule Demo
          </button>
          <button className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:bg-opacity-10 transition-colors">
            Contact Sales
          </button>
        </div>
      </div>

      <div className="text-center text-sm text-text-secondary">
        <p>
          All plans include a 14-day free trial. No credit card required. 
          Cancel anytime with no questions asked.
        </p>
      </div>
    </div>
  );
};

export default PricingCard;