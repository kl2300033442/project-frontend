import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, Target, DollarSign, TrendingUp, Award, Globe } from 'lucide-react';
import { useCampaigns } from '../context/CampaignContext';

const HomePage = () => {
  const { featuredCampaigns } = useCampaigns();
  const [animatedStats, setAnimatedStats] = useState({
    donated: 0,
    campaigns: 0,
    donors: 0,
    countries: 0
  });

  const targetStats = {
    donated: 2500000,
    campaigns: 1250,
    donors: 45000,
    countries: 85
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    const incrementStats = (step) => {
      if (step <= steps) {
        const progress = step / steps;
        setAnimatedStats({
          donated: Math.floor(targetStats.donated * progress),
          campaigns: Math.floor(targetStats.campaigns * progress),
          donors: Math.floor(targetStats.donors * progress),
          countries: Math.floor(targetStats.countries * progress)
        });
        setTimeout(() => incrementStats(step + 1), stepTime);
      }
    };

    const timer = setTimeout(() => incrementStats(0), 500);
    return () => clearTimeout(timer);
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateProgress = (raised, goal) => {
    return Math.min((raised / goal) * 100, 100);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 fade-in">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Make a <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">Difference</span> Today
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                Join thousands of compassionate donors supporting causes that matter. Every donation creates ripples of positive change.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Explore Campaigns
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300"
                >
                  How it Works
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 slide-up" style={{ animationDelay: '0.2s' }}>
                    <Heart className="h-12 w-12 text-pink-300 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Trust & Transparency</h3>
                    <p className="text-blue-100 text-sm">Every donation tracked with full transparency</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 slide-up" style={{ animationDelay: '0.6s' }}>
                    <Globe className="h-12 w-12 text-green-300 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Global Impact</h3>
                    <p className="text-blue-100 text-sm">Supporting communities worldwide</p>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 slide-up" style={{ animationDelay: '0.4s' }}>
                    <Users className="h-12 w-12 text-blue-300 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Community Driven</h3>
                    <p className="text-blue-100 text-sm">Built by donors, for causes that matter</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 slide-up" style={{ animationDelay: '0.8s' }}>
                    <Award className="h-12 w-12 text-yellow-300 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Verified Campaigns</h3>
                    <p className="text-blue-100 text-sm">All campaigns thoroughly vetted</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
                <DollarSign className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {formatCurrency(animatedStats.donated)}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Total Donated</div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                <Target className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {animatedStats.campaigns.toLocaleString()}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Campaigns Funded</div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
                <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {animatedStats.donors.toLocaleString()}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Happy Donors</div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full mb-4">
                <Globe className="h-8 w-8 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {animatedStats.countries}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Countries Reached</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Campaigns
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Discover urgent causes and ongoing projects making a real impact in communities worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredCampaigns.slice(0, 3).map((campaign, index) => (
              <div key={campaign.id} className="card-hover bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative">
                  <img 
                    src={campaign.image} 
                    alt={campaign.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {campaign.urgent && (
                      <span className="px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
                        Urgent
                      </span>
                    )}
                    <span className="px-3 py-1 bg-blue-500 text-white text-xs font-medium rounded-full">
                      {campaign.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <img 
                      src={campaign.organizationLogo} 
                      alt={campaign.organizationName}
                      className="w-8 h-8 rounded-full object-cover mr-3"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {campaign.organizationName}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                    {campaign.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {campaign.shortDescription}
                  </p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Progress</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {Math.round(calculateProgress(campaign.raised, campaign.goal))}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="progress-fill bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full"
                        style={{ width: `${calculateProgress(campaign.raised, campaign.goal)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {formatCurrency(campaign.raised)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        raised of {formatCurrency(campaign.goal)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {campaign.donorCount}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">donors</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Link
                      to={`/campaign/${campaign.id}`}
                      className="flex-1 btn-hover text-center py-3 px-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 font-medium rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300"
                    >
                      Learn More
                    </Link>
                    <Link
                      to={`/donate/${campaign.id}`}
                      className="flex-1 btn-hover text-center py-3 px-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-teal-700 transition-all duration-300"
                    >
                      Donate Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/explore"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-teal-700 transition-all duration-300 hover:scale-105"
            >
              View All Campaigns
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How DonateHub Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Making a difference is simple and transparent
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
                <Target className="h-10 w-10 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                1. Choose a Cause
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Browse verified campaigns and find causes that matter to you. Each campaign is thoroughly vetted for authenticity.
              </p>
            </div>

            <div className="text-center slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-6">
                <Heart className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                2. Make Your Donation
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Contribute any amount securely through our encrypted payment system. Every dollar goes directly to the cause.
              </p>
            </div>

            <div className="text-center slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-6">
                <TrendingUp className="h-10 w-10 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                3. Track Impact
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Receive updates on how your donation is making a difference. See real results and stories from beneficiaries.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/how-it-works"
              className="inline-flex items-center justify-center px-8 py-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-300 border border-gray-200 dark:border-gray-600"
            >
              Learn More About Our Process
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;