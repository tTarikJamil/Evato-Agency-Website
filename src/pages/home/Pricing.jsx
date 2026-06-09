import React, { useState } from 'react'
import HeadingSection from '../../components/HeadingSection'

const pricingPlans = [
  {
    name: "Freelancer",
    monthlyPrice: 25,
    yearlyPrice: 250,
    description: "Perfect for solo professionals",
    features: ["1 Project", "Basic Support", "All Templates", "5GB Storage"],
    color: "from-gray-50 to-white",
    accent: "border-gray-200",
  },
  {
    name: "Professional",
    monthlyPrice: 65,
    yearlyPrice: 650,
    description: "Great for growing teams",
    features: ["5 Projects", "Priority Support", "All Templates", "25GB Storage", "Advanced Analytics"],
    popular: true,
    color: "from-indigo-600 to-violet-700",
    accent: "border-indigo-500",
  },
  {
    name: "Agency",
    monthlyPrice: 95,
    yearlyPrice: 950,
    description: "Built for agencies at scale",
    features: ["Unlimited Projects", "24/7 Support", "All Templates", "Unlimited Storage", "Custom Branding", "Team Collaboration"],
    color: "from-gray-50 to-white",
    accent: "border-gray-200",
  },
]

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div className='section-container'>
      <HeadingSection
        heading="Simple, Transparent Pricing"
        subheading="Pricing"
        description="Choose a plan that works best for you. No hidden fees."
      />

      {/* Toggle */}
      <div className='flex justify-center mb-12'>
        <div className='bg-gray-100 p-1 rounded-xl flex items-center gap-1'>
          <button
            onClick={() => setIsYearly(false)}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
              !isYearly ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsYearly(true)}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
              isYearly ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Yearly
            <span className='bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full'>Save 20%</span>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto'>
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl overflow-hidden border-2 ${plan.accent} transition-all duration-300 hover:-translate-y-1 ${
              plan.popular ? "shadow-2xl shadow-indigo-200 scale-105" : "hover:shadow-xl"
            }`}
          >
            {plan.popular && (
              <div className='absolute top-4 right-4 bg-white text-indigo-600 text-xs font-bold px-3 py-1 rounded-full shadow-sm'>
                Most Popular
              </div>
            )}

            <div className={`bg-gradient-to-br ${plan.color} p-8`}>
              <h3 className={`text-xl font-bold mb-1 ${plan.popular ? "text-white" : "text-gray-900"}`}>{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.popular ? "text-indigo-200" : "text-gray-500"}`}>{plan.description}</p>

              <div className='mb-6'>
                <span className={`text-5xl font-extrabold ${plan.popular ? "text-white" : "text-gray-900"}`}>
                  ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className={`text-sm ml-1 ${plan.popular ? "text-indigo-200" : "text-gray-400"}`}>
                  /{isYearly ? "year" : "month"}
                </span>
              </div>

              <button className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                plan.popular
                  ? "bg-white text-indigo-600 hover:bg-indigo-50"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}>
                Get Started with {plan.name}
              </button>
            </div>

            <div className='bg-white p-6'>
              <p className='text-xs font-bold text-gray-400 uppercase tracking-wider mb-4'>What's included</p>
              <ul className='space-y-3'>
                {plan.features.map((feature, i) => (
                  <li key={i} className='flex items-center gap-3 text-sm text-gray-600'>
                    <div className='w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0'>
                      <svg className='w-3 h-3 text-indigo-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.5} d='M5 13l4 4L19 7' />
                      </svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Pricing
