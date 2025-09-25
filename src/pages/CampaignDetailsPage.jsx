import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, Share2, MapPin, Calendar, Users, Target, 
  CheckCircle, Clock, ArrowRight, Facebook, Twitter, Linkedin, Copy
} from 'lucide-react';
import { useCampaigns } from '../context/CampaignContext';

const CampaignDetailsPage = () => {
  const { id } = useParams();
  const { getCampaignById } = useCampaigns();
  const [campaign, setCampaign] = useState(null);
  const [activeTab, setActiveTab] = useState('about');
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const campaignData = getCampaignById(id);
    setCampaign(campaignData);
  }, [id, getCampaignById]);

  if (!campaign) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading campaign details...</p>
        </div>
      </div>
    );
  }

  const calculateProgress = (raised, goal) => {
    return Math.min((raised / goal) * 100, 100);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getTimeRemaining = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const timeDiff = deadlineDate - now;
    
    if (timeDiff <= 0) {
      return 'Campaign ended';
    }
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    return `${days} day${days !== 1 ? 's' : ''} left`;
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `Support "${campaign.title}" on DonateHub - ${campaign.shortDescription}`;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url).then(() => {
          setCopySuccess(true);
          setTimeout(() => setCopySuccess(false), 2000);
        });
        break;
    }
    setShowShareMenu(false);
  };

  const tabs = [
    { id: 'about', label: 'About' },
    { id: 'updates', label: `Updates (${campaign.updates.length})` },
    { id: 'donors', label: `Donors (${campaign.donorCount})` }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="relative mb-8">
              <img 
                src={campaign.image} 
                alt={campaign.title}
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute top-6 left-6 flex gap-3">
                {campaign.urgent && (
                  <span className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-full">
                    Urgent
                  </span>
                )}
                {campaign.featured && (
                  <span className="px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-full">
                    Featured
                  </span>
                )}
                <span className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-full">
                  {campaign.category}
                </span>
              </div>
              {campaign.verified && (
                <div className="absolute top-6 right-6">
                  <div className="p-3 bg-green-500 rounded-full">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                </div>
              )}
            </div>

            {/* Campaign Header */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <img 
                  src={campaign.organizationLogo} 
                  alt={campaign.organizationName}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {campaign.organizationName}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Verified Organization</p>
                </div>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {campaign.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {campaign.location}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {getTimeRemaining(campaign.deadline)}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {campaign.donorCount} supporters
                </div>
              </div>
            </div>

            {/* Progress Section */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg mb-8">
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatCurrency(campaign.raised)}
                  </span>
                  <span className="text-lg text-gray-600 dark:text-gray-400">
                    {Math.round(calculateProgress(campaign.raised, campaign.goal))}% funded
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div 
                    className="progress-fill bg-gradient-to-r from-blue-500 to-teal-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${calculateProgress(campaign.raised, campaign.goal)}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  raised of {formatCurrency(campaign.goal)} goal
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {campaign.donorCount}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">supporters</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {getTimeRemaining(campaign.deadline) === 'Campaign ended' ? '0' : getTimeRemaining(campaign.deadline).split(' ')[0]}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">days left</div>
                </div>
              </div>
            </div>

            {/* Tabs Navigation */}
            <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
              <div className="flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="mb-8">
              {activeTab === 'about' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      Campaign Description
                    </h3>
                    <div className="prose dark:prose-invert max-w-none">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {campaign.description}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      How Your Donation Helps
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">$25</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Provides basic supplies for one family</div>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">$100</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Supports infrastructure development</div>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">$500</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Funds complete project implementation</div>
                      </div>
                    </div>
                  </div>

                  {campaign.tags.length > 0 && (
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        Tags
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {campaign.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'updates' && (
                <div className="space-y-6">
                  {campaign.updates.length > 0 ? (
                    campaign.updates.map((update) => (
                      <div key={update.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                        <div className="flex items-center mb-4">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mr-4">
                            <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">{update.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{update.date}</p>
                          </div>
                        </div>
                        {update.image && (
                          <img 
                            src={update.image} 
                            alt={update.title}
                            className="w-full h-64 object-cover rounded-lg mb-4"
                          />
                        )}
                        <p className="text-gray-700 dark:text-gray-300">{update.content}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 dark:text-gray-400">No updates yet. Check back soon!</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'donors' && (
                <div className="space-y-4">
                  <div className="text-center py-12">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      {campaign.donorCount} generous supporters have contributed to this campaign.
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                      Donor information is kept private for security reasons.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Donate Card */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  Support This Campaign
                </h3>
                
                <div className="space-y-4 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {formatCurrency(campaign.raised)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      raised of {formatCurrency(campaign.goal)} goal
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${calculateProgress(campaign.raised, campaign.goal)}%` }}
                    ></div>
                  </div>
                </div>

                <Link
                  to={`/donate/${campaign.id}`}
                  className="w-full btn-hover flex items-center justify-center py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-teal-700 transition-all duration-300 mb-4"
                >
                  Donate Now
                  <Heart className="ml-2 h-5 w-5" />
                </Link>

                <div className="relative">
                  <button
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="w-full flex items-center justify-center py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Share2 className="mr-2 h-5 w-5" />
                    Share Campaign
                  </button>

                  {showShareMenu && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-700 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 py-2 z-10">
                      <button
                        onClick={() => handleShare('facebook')}
                        className="w-full flex items-center px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-600"
                      >
                        <Facebook className="h-4 w-4 mr-3 text-blue-600" />
                        Facebook
                      </button>
                      <button
                        onClick={() => handleShare('twitter')}
                        className="w-full flex items-center px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-600"
                      >
                        <Twitter className="h-4 w-4 mr-3 text-blue-400" />
                        Twitter
                      </button>
                      <button
                        onClick={() => handleShare('linkedin')}
                        className="w-full flex items-center px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-600"
                      >
                        <Linkedin className="h-4 w-4 mr-3 text-blue-700" />
                        LinkedIn
                      </button>
                      <button
                        onClick={() => handleShare('copy')}
                        className="w-full flex items-center px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-600"
                      >
                        <Copy className="h-4 w-4 mr-3 text-gray-600" />
                        {copySuccess ? 'Copied!' : 'Copy Link'}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Organization Info */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  About the Organization
                </h3>
                
                <div className="flex items-center mb-4">
                  <img 
                    src={campaign.organizationLogo} 
                    alt={campaign.organizationName}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {campaign.organizationName}
                    </h4>
                    <div className="flex items-center mt-1">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600 dark:text-green-400">Verified</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  This organization has been verified and is committed to transparency in their operations and fund usage.
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Active Campaigns</span>
                    <span className="font-medium text-gray-900 dark:text-white">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total Raised</span>
                    <span className="font-medium text-gray-900 dark:text-white">$450,000+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Years Active</span>
                    <span className="font-medium text-gray-900 dark:text-white">8</span>
                  </div>
                </div>
              </div>

              {/* Security Info */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6">
                <div className="flex items-center mb-3">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400 mr-2" />
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                    Secure Donations
                  </h3>
                </div>
                <p className="text-green-700 dark:text-green-300 text-sm">
                  Your donation is protected by SSL encryption and goes directly to the verified organization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetailsPage;