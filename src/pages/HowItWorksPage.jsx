import React from 'react';
import { 
  Search, Heart, Shield, TrendingUp, UserCheck, CreditCard, 
  FileText, Share2, Bell, CheckCircle, Award, Smartphone
} from 'lucide-react';

const HowItWorksPage = () => {
  const steps = [
    {
      icon: Search,
      title: "Discover Campaigns",
      description: "Browse through hundreds of verified charitable campaigns across various categories including healthcare, education, disaster relief, and community development.",
      details: [
        "Use our advanced search and filtering system",
        "Browse by category, location, or urgency",
        "Read detailed campaign descriptions and updates",
        "View organization profiles and verification badges"
      ]
    },
    {
      icon: UserCheck,
      title: "Create Your Account",
      description: "Sign up for a free account to track your donations, receive updates, and build your giving portfolio with tax-deductible receipts.",
      details: [
        "Quick and secure registration process",
        "Email verification for account security",
        "Optional profile completion for personalized experience",
        "Privacy settings and data protection controls"
      ]
    },
    {
      icon: Heart,
      title: "Choose Your Impact",
      description: "Select campaigns that resonate with your values and decide how much you want to contribute. Every donation, no matter the size, makes a difference.",
      details: [
        "Flexible donation amounts starting from $1",
        "One-time or recurring donation options",
        "Suggested donation levels with impact descriptions",
        "Anonymous donation option available"
      ]
    },
    {
      icon: CreditCard,
      title: "Secure Payment",
      description: "Make your donation through our encrypted payment gateway. We support major credit cards, PayPal, and bank transfers for your convenience.",
      details: [
        "SSL encryption for all transactions",
        "PCI-compliant payment processing",
        "Multiple payment method options",
        "Instant payment confirmation"
      ]
    },
    {
      icon: FileText,
      title: "Get Your Receipt",
      description: "Receive an instant tax-deductible receipt via email. Download and save receipts for your records and tax filing purposes.",
      details: [
        "Automatic receipt generation",
        "Tax-deductible documentation included",
        "Digital receipt storage in your account",
        "Annual giving summary reports"
      ]
    },
    {
      icon: TrendingUp,
      title: "Track Your Impact",
      description: "Follow campaign progress and receive updates about how your donation is being used. See the real-world impact of your generosity.",
      details: [
        "Real-time campaign progress updates",
        "Photo and video updates from beneficiaries",
        "Detailed financial transparency reports",
        "Success stories and testimonials"
      ]
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "100% Secure & Verified",
      description: "Every campaign undergoes rigorous verification. Our security measures protect your data and ensure donations reach their intended recipients.",
      stats: "99.9% uptime guarantee"
    },
    {
      icon: Award,
      title: "Transparent Operations",
      description: "Complete financial transparency with detailed reports on how funds are used. Track every dollar from donation to impact.",
      stats: "100% transparency reports"
    },
    {
      icon: Bell,
      title: "Regular Updates",
      description: "Stay informed with regular updates from campaign organizers. Get progress reports, photos, and success stories delivered to your inbox.",
      stats: "Weekly progress updates"
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Donate anywhere, anytime with our mobile-responsive platform. Full functionality across all devices and browsers.",
      stats: "Available 24/7"
    }
  ];

  const donorTypes = [
    {
      title: "Individual Donors",
      description: "Personal donors making one-time or recurring contributions",
      features: [
        "Personal donation dashboard",
        "Tax-deductible receipt management",
        "Campaign recommendation engine",
        "Social sharing tools",
        "Giving history and analytics"
      ]
    },
    {
      title: "Corporate Partners",
      description: "Companies looking to make a positive social impact",
      features: [
        "Corporate giving programs",
        "Employee matching donations",
        "Team fundraising campaigns",
        "Corporate social responsibility reporting",
        "Brand partnership opportunities"
      ]
    },
    {
      title: "Nonprofit Organizations",
      description: "Charitable organizations raising funds for their causes",
      features: [
        "Campaign creation and management tools",
        "Donor communication platform",
        "Financial reporting and analytics",
        "Grant application assistance",
        "Fundraising strategy consultation"
      ]
    }
  ];

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 fade-in">
            How DonateHub <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">Works</span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed slide-up">
            Your journey to making a meaningful impact starts here. Discover how our platform connects your generosity with causes that need it most.
          </p>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Simple Steps to Make a Difference
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Follow these easy steps to start your giving journey
            </p>
          </div>

          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <div className="relative">
                    <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                        {index + 1}
                      </span>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover">
                      <div className="flex items-center mb-6">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg mr-4">
                          <step.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {step.title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                        {step.description}
                      </p>
                      
                      <ul className="space-y-3">
                        {step.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700 dark:text-gray-300">
                              {detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-1/2">
                  <div className="relative">
                    <img 
                      src={`https://images.pexels.com/photos/${
                        [2916450, 5691534, 6646918, 4386467, 6646923, 5691658][index]
                      }/pexels-photo-${
                        [2916450, 5691534, 6646918, 4386467, 6646923, 5691658][index]
                      }.jpeg?auto=compress&cs=tinysrgb&w=800`}
                      alt={step.title}
                      className="w-full h-80 object-cover rounded-2xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-2xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose DonateHub?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Built with security, transparency, and impact in mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg card-hover text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
                  <feature.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {feature.description}
                </p>
                
                <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-lg py-2 px-3">
                  {feature.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              For Every Type of Giver
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Tailored experiences for individuals, corporations, and organizations
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {donorTypes.map((type, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {type.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {type.description}
                </p>
                
                <ul className="space-y-3">
                  {type.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Common Questions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Quick answers to frequently asked questions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                How do I know my donation is secure?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We use bank-level SSL encryption and are PCI-compliant. All campaigns are verified before being published on our platform.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Can I get tax receipts for my donations?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Yes, you'll receive instant tax-deductible receipts for all donations made through verified charitable organizations on our platform.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                How much of my donation goes to the cause?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We take a small 2.9% + $0.30 processing fee to cover platform costs. The rest goes directly to your chosen campaign.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Can I set up recurring donations?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Absolutely! You can set up monthly, quarterly, or annual recurring donations to your favorite campaigns and causes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of donors who are creating positive change around the world. Start your giving journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/explore"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 hover:scale-105"
              >
                Browse Campaigns
                <Search className="ml-2 h-5 w-5" />
              </a>
              <a
                href="/register"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                Create Account
                <UserCheck className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;