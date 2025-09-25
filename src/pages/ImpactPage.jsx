import React, { useEffect, useState } from 'react';
import { 
  Users, DollarSign, Heart, Globe, TrendingUp, Award, 
  Droplets, GraduationCap, Stethoscope, Home, TreePine, HandHeart
} from 'lucide-react';

const ImpactPage = () => {
  const [animatedStats, setAnimatedStats] = useState({
    totalDonated: 0,
    livesImpacted: 0,
    campaignsFunded: 0,
    countriesReached: 0,
    volunteers: 0,
    partnersActive: 0
  });

  const targetStats = {
    totalDonated: 2500000,
    livesImpacted: 125000,
    campaignsFunded: 1250,
    countriesReached: 85,
    volunteers: 5200,
    partnersActive: 340
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    const incrementStats = (step) => {
      if (step <= steps) {
        const progress = step / steps;
        setAnimatedStats({
          totalDonated: Math.floor(targetStats.totalDonated * progress),
          livesImpacted: Math.floor(targetStats.livesImpacted * progress),
          campaignsFunded: Math.floor(targetStats.campaignsFunded * progress),
          countriesReached: Math.floor(targetStats.countriesReached * progress),
          volunteers: Math.floor(targetStats.volunteers * progress),
          partnersActive: Math.floor(targetStats.partnersActive * progress)
        });
        setTimeout(() => incrementStats(step + 1), stepTime);
      }
    };

    const timer = setTimeout(() => incrementStats(0), 500);
    return () => clearTimeout(timer);
  }, []);

  const impactCategories = [
    {
      icon: Droplets,
      title: 'Clean Water Access',
      description: 'Providing safe drinking water to communities worldwide',
      stats: {
        beneficiaries: '45,000+',
        projects: '120',
        countries: '15'
      },
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      icon: GraduationCap,
      title: 'Education Support',
      description: 'Empowering children and adults through quality education',
      stats: {
        beneficiaries: '32,500+',
        projects: '95',
        countries: '12'
      },
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      icon: Stethoscope,
      title: 'Healthcare Assistance',
      description: 'Medical care and treatment for those in need',
      stats: {
        beneficiaries: '28,700+',
        projects: '78',
        countries: '18'
      },
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      icon: Home,
      title: 'Disaster Relief',
      description: 'Emergency aid and rebuilding support for affected communities',
      stats: {
        beneficiaries: '18,800+',
        projects: '45',
        countries: '8'
      },
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    }
  ];

  const successStories = [
    {
      id: 1,
      title: 'Clean Water Transforms Rural Kenya Village',
      image: 'https://images.pexels.com/photos/2995101/pexels-photo-2995101.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Thanks to your donations, the village of Kimana now has access to clean, safe drinking water. Over 500 families no longer have to walk miles for water.',
      impact: '500 families served',
      location: 'Kenya, East Africa',
      category: 'Water & Sanitation'
    },
    {
      id: 2,
      title: 'School Built in Remote Philippine Island',
      image: 'https://images.pexels.com/photos/8535231/pexels-photo-8535231.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'A new school now serves 200 children on a remote island. The building includes modern classrooms, a library, and computer lab funded entirely by donations.',
      impact: '200 children educated',
      location: 'Philippines',
      category: 'Education'
    },
    {
      id: 3,
      title: 'Mobile Clinic Reaches Remote Communities',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Our mobile medical clinic has provided healthcare services to over 1,000 people in remote areas, including vaccinations, treatments, and health education.',
      impact: '1,000+ patients treated',
      location: 'Rural India',
      category: 'Healthcare'
    }
  ];

  const testimonials = [
    {
      name: 'Maria Santos',
      role: 'Teacher, Philippines',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'The new school has completely transformed our community. Children who used to walk 5 miles to school now have access to quality education right in their village. Thank you to everyone who donated!'
    },
    {
      name: 'Dr. James Ochieng',
      role: 'Community Health Worker, Kenya',
      avatar: 'https://images.pexels.com/photos/612608/pexels-photo-612608.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'The clean water project has dramatically reduced waterborne diseases in our community. Mothers no longer worry about their children getting sick from contaminated water.'
    },
    {
      name: 'Sarah Johnson',
      role: 'Donor & Volunteer, USA',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: "Seeing the direct impact of my donations through updates and photos gives me such joy. It's incredible how a small amount can make such a big difference in someone's life."
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-teal-600 to-blue-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-green-400/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 fade-in">
            Our Collective <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">Impact</span>
          </h1>
          <p className="text-xl lg:text-2xl text-green-100 max-w-4xl mx-auto leading-relaxed slide-up">
            Together, we've created waves of positive change across the globe. See how your donations are transforming lives and building stronger communities.
          </p>
        </div>
      </section>

      {/* Overall Impact Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Impact by the Numbers
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Real results from your generous contributions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-6">
                <DollarSign className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {formatCurrency(animatedStats.totalDonated)}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Total Donated</div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
                <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {animatedStats.livesImpacted.toLocaleString()}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Lives Impacted</div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-6">
                <Award className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {animatedStats.campaignsFunded.toLocaleString()}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Campaigns Funded</div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full mb-6">
                <Globe className="h-8 w-8 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {animatedStats.countriesReached}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Countries Reached</div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 dark:bg-teal-900/30 rounded-full mb-6">
                <HandHeart className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {animatedStats.volunteers.toLocaleString()}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Active Volunteers</div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-full mb-6">
                <TrendingUp className="h-8 w-8 text-pink-600 dark:text-pink-400" />
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {animatedStats.partnersActive}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Partner Organizations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact by Category */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Impact Across Categories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Breaking down our achievements by focus area
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactCategories.map((category, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg card-hover">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${category.bgColor} rounded-full mb-6`}>
                  <category.icon className="h-8 w-8 text-current" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {category.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {category.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Beneficiaries</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{category.stats.beneficiaries}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Projects</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{category.stats.projects}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Countries</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{category.stats.countries}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Real stories of transformation and hope
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={story.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden card-hover">
                <div className="relative">
                  <img 
                    src={story.image} 
                    alt={story.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
                      {story.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {story.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {story.description}
                  </p>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                        {story.impact}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {story.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Voices of Impact
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Hear from those whose lives have been touched by your generosity
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg card-hover">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 italic">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Looking Forward
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Our goals for the next year
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">$5M</div>
                <div className="text-blue-100">Total Donations Goal</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">250K</div>
                <div className="text-blue-100">Lives to Impact</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">100</div>
                <div className="text-blue-100">New Countries</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">2K</div>
                <div className="text-blue-100">New Campaigns</div>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <h3 className="text-2xl font-bold mb-4">
                Join Us in Creating an Even Greater Impact
              </h3>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                With your continued support, we can reach even more communities and create lasting change around the world.
              </p>
              <a
                href="/explore"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 hover:scale-105"
              >
                Support a Campaign Today
                <Heart className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ImpactPage;