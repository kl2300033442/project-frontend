import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Heart, Lock, CreditCard, DollarSign, Gift, 
  CheckCircle, ArrowRight, Shield, Receipt
} from 'lucide-react';
import { useCampaigns } from '../context/CampaignContext';

const DonatePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getCampaignById } = useCampaigns();
  
  const [campaign, setCampaign] = useState(null);
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    anonymous: false,
    recurring: false,
    frequency: 'monthly'
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const predefinedAmounts = [25, 50, 100, 250, 500, 1000];

  useEffect(() => {
    const campaignData = getCampaignById(id);
    setCampaign(campaignData);
  }, [id, getCampaignById]);

  if (!campaign) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading donation form...</p>
        </div>
      </div>
    );
  }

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

  const getFinalAmount = () => {
    if (donationAmount === 'custom') {
      return parseFloat(customAmount) || 0;
    }
    return parseFloat(donationAmount) || 0;
  };

  const calculateFees = (amount) => {
    // 2.9% + $0.30 processing fee
    return (amount * 0.029) + 0.30;
  };

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount.toString());
    setCustomAmount('');
  };

  const handleCustomAmountSelect = () => {
    setDonationAmount('custom');
  };

  const handleInputChange = (field, value) => {
    setDonorInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleCardInputChange = (field, value) => {
    let formattedValue = value;
    
    // Format card number
    if (field === 'number') {
      formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
    }
    
    // Format expiry date
    if (field === 'expiry') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
    }
    
    // Format CVV
    if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }
    
    setCardInfo(prev => ({ ...prev, [field]: formattedValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!getFinalAmount() || getFinalAmount() < 1) {
      alert('Please enter a valid donation amount');
      return;
    }
    
    if (!donorInfo.firstName || !donorInfo.lastName || !donorInfo.email) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (paymentMethod === 'card' && (!cardInfo.number || !cardInfo.expiry || !cardInfo.cvv || !cardInfo.name)) {
      alert('Please fill in all card information');
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
    }, 3000);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate(`/campaign/${campaign.id}`);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-6">
            <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Thank You!
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your donation of {formatCurrency(getFinalAmount())} has been successfully processed.
          </p>
          
          <div className="space-y-3 mb-8">
            <div className="flex items-center justify-center text-sm text-gray-600 dark:text-gray-400">
              <Receipt className="h-4 w-4 mr-2" />
              Tax receipt sent to {donorInfo.email}
            </div>
            <div className="flex items-center justify-center text-sm text-gray-600 dark:text-gray-400">
              <Heart className="h-4 w-4 mr-2" />
              You'll receive campaign updates via email
            </div>
          </div>
          
          <button
            onClick={handleSuccessClose}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Make a Donation
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Support "{campaign.title}" and help make a difference
                </p>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Donation Amount */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Choose Amount
                    </h3>
                    
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {predefinedAmounts.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => handleAmountSelect(amount)}
                          className={`py-4 px-6 text-center border-2 rounded-xl font-semibold transition-all ${
                            donationAmount === amount.toString()
                              ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                              : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-300'
                          }`}
                        >
                          {formatCurrency(amount)}
                        </button>
                      ))}
                    </div>
                    
                    <div className="relative">
                      <button
                        type="button"
                        onClick={handleCustomAmountSelect}
                        className={`w-full py-4 px-6 text-left border-2 rounded-xl font-semibold transition-all ${
                          donationAmount === 'custom'
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-300 dark:border-gray-600 hover:border-blue-300'
                        }`}
                      >
                        <DollarSign className="inline h-5 w-5 mr-2" />
                        Other Amount
                      </button>
                      {donationAmount === 'custom' && (
                        <input
                          type="number"
                          placeholder="Enter custom amount"
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          className="w-full mt-3 py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                          min="1"
                          step="0.01"
                        />
                      )}
                    </div>
                  </div>

                  {/* Recurring Donation */}
                  <div>
                    <div className="flex items-center mb-4">
                      <input
                        type="checkbox"
                        id="recurring"
                        checked={donorInfo.recurring}
                        onChange={(e) => handleInputChange('recurring', e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="recurring" className="ml-3 text-gray-700 dark:text-gray-300">
                        Make this a recurring donation
                      </label>
                    </div>
                    
                    {donorInfo.recurring && (
                      <select
                        value={donorInfo.frequency}
                        onChange={(e) => handleInputChange('frequency', e.target.value)}
                        className="w-full py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      >
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                        <option value="yearly">Yearly</option>
                      </select>
                    )}
                  </div>

                  {/* Donor Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Your Information
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="First Name *"
                        value={donorInfo.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Last Name *"
                        value={donorInfo.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        required
                      />
                    </div>
                    
                    <input
                      type="email"
                      placeholder="Email Address *"
                      value={donorInfo.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white mb-4"
                      required
                    />
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="anonymous"
                        checked={donorInfo.anonymous}
                        onChange={(e) => handleInputChange('anonymous', e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="anonymous" className="ml-3 text-gray-700 dark:text-gray-300">
                        Make my donation anonymous
                      </label>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Payment Method
                    </h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center">
                        <input
                          type="radio"
                          id="card"
                          value="card"
                          checked={paymentMethod === 'card'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <label htmlFor="card" className="ml-3 flex items-center text-gray-700 dark:text-gray-300">
                          <CreditCard className="h-5 w-5 mr-2" />
                          Credit/Debit Card
                        </label>
                      </div>
                      
                      <div className="flex items-center">
                        <input
                          type="radio"
                          id="paypal"
                          value="paypal"
                          checked={paymentMethod === 'paypal'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <label htmlFor="paypal" className="ml-3 flex items-center text-gray-700 dark:text-gray-300">
                          <Gift className="h-5 w-5 mr-2" />
                          PayPal
                        </label>
                      </div>
                    </div>

                    {/* Card Information */}
                    {paymentMethod === 'card' && (
                      <div className="space-y-4">
                        <input
                          type="text"
                          placeholder="Cardholder Name *"
                          value={cardInfo.name}
                          onChange={(e) => handleCardInputChange('name', e.target.value)}
                          className="w-full py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                          required
                        />
                        
                        <input
                          type="text"
                          placeholder="Card Number *"
                          value={cardInfo.number}
                          onChange={(e) => handleCardInputChange('number', e.target.value)}
                          className="w-full py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                          maxLength="19"
                          required
                        />
                        
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="MM/YY *"
                            value={cardInfo.expiry}
                            onChange={(e) => handleCardInputChange('expiry', e.target.value)}
                            className="py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                            maxLength="5"
                            required
                          />
                          <input
                            type="text"
                            placeholder="CVV *"
                            value={cardInfo.cvv}
                            onChange={(e) => handleCardInputChange('cvv', e.target.value)}
                            className="py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                            maxLength="4"
                            required
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isProcessing || !getFinalAmount()}
                    className="w-full flex items-center justify-center py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <>
                        <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 h-5 w-5" />
                        Donate {getFinalAmount() ? formatCurrency(getFinalAmount()) : ''}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Campaign Summary */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                <img 
                  src={campaign.image} 
                  alt={campaign.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {campaign.title}
                </h3>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  by {campaign.organizationName}
                </p>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatCurrency(campaign.raised)}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {Math.round(calculateProgress(campaign.raised, campaign.goal))}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full"
                      style={{ width: `${calculateProgress(campaign.raised, campaign.goal)}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    raised of {formatCurrency(campaign.goal)} goal
                  </p>
                </div>
              </div>

              {/* Donation Summary */}
              {getFinalAmount() > 0 && (
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Donation Summary
                  </h3>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Donation Amount</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(getFinalAmount())}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Processing Fee</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(calculateFees(getFinalAmount()))}
                      </span>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-2 flex justify-between">
                      <span className="font-semibold text-gray-900 dark:text-white">Total</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(getFinalAmount() + calculateFees(getFinalAmount()))}
                      </span>
                    </div>
                  </div>
                  
                  {donorInfo.recurring && (
                    <div className="mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <p className="text-sm text-purple-700 dark:text-purple-300">
                        This will be charged {donorInfo.frequency}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Security Notice */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6">
                <div className="flex items-center mb-3">
                  <Shield className="h-6 w-6 text-green-600 dark:text-green-400 mr-2" />
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                    Secure & Protected
                  </h3>
                </div>
                <div className="space-y-2 text-sm text-green-700 dark:text-green-300">
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    SSL encrypted payments
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Tax-deductible receipt
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    100% goes to the cause
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonatePage;