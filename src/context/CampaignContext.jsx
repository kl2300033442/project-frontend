import React, { createContext, useContext, useState, useEffect } from 'react';

const CampaignContext = createContext();

export const useCampaigns = () => {
  const context = useContext(CampaignContext);
  if (!context) {
    throw new Error('useCampaigns must be used within a CampaignProvider');
  }
  return context;
};

const mockCampaigns = [
  {
    id: '1',
    title: 'Clean Water for Rural Communities',
    description: 'Help us provide clean, safe drinking water to over 1,000 families in remote rural areas. Your donation will fund the installation of water purification systems, wells, and distribution networks that will serve these communities for decades to come. This comprehensive project includes drilling new boreholes, installing solar-powered water pumps, building water storage tanks, and training local technicians for maintenance. Every dollar donated directly contributes to improving health outcomes, reducing waterborne diseases, and empowering communities with sustainable access to this fundamental human right.',
    shortDescription: 'Providing clean water access to 1,000+ families in rural areas',
    goal: 50000,
    raised: 32500,
    category: 'Water & Sanitation',
    image: 'https://images.pexels.com/photos/2995101/pexels-photo-2995101.jpeg?auto=compress&cs=tinysrgb&w=800',
    organizationName: 'Water for All Foundation',
    organizationLogo: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    location: 'Kenya, East Africa',
    deadline: '2024-03-15',
    featured: true,
    urgent: false,
    verified: true,
    donorCount: 324,
    updates: [
      {
        id: '1',
        title: 'First Well Successfully Drilled',
        content: 'We are excited to announce that the first well has been successfully drilled and is now providing clean water to 50 families!',
        date: '2024-01-15',
        image: 'https://images.pexels.com/photos/2995101/pexels-photo-2995101.jpeg?auto=compress&cs=tinysrgb&w=400'
      }
    ],
    tags: ['water', 'rural', 'africa', 'health', 'community']
  },
  {
    id: '2',
    title: 'Emergency Food Relief for Disaster Victims',
    description: 'Recent floods have left thousands of families without access to food and basic necessities. We need immediate support to provide emergency food packages, clean water, and temporary shelter materials to affected communities. Our emergency response team is already on the ground, working 24/7 to distribute aid to the most vulnerable families. Each donation helps us provide a family with a complete survival package including rice, beans, cooking oil, clean water, blankets, and hygiene supplies for one month.',
    shortDescription: 'Emergency food relief for flood-affected families',
    goal: 75000,
    raised: 45200,
    category: 'Emergency Relief',
    image: 'https://images.pexels.com/photos/6995126/pexels-photo-6995126.jpeg?auto=compress&cs=tinysrgb&w=800',
    organizationName: 'Global Relief Network',
    organizationLogo: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    location: 'Philippines',
    deadline: '2024-02-28',
    featured: true,
    urgent: true,
    verified: true,
    donorCount: 567,
    updates: [
      {
        id: '1',
        title: 'Relief Packages Distributed',
        content: 'Over 500 food packages have been distributed to families in the most affected areas.',
        date: '2024-01-20'
      }
    ],
    tags: ['emergency', 'food', 'disaster', 'urgent', 'relief']
  },
  {
    id: '3',
    title: 'Education Support for Underprivileged Children',
    description: 'Support quality education for children from low-income families by providing school supplies, uniforms, and scholarship opportunities. Your contribution will help break the cycle of poverty through education. This program covers school fees, textbooks, uniforms, nutritious meals, and after-school tutoring for 200 children from grades 1-12. We also provide digital literacy training, career counseling, and university preparation courses to ensure these children have the tools they need for a brighter future.',
    shortDescription: 'Educational support and scholarships for 200 children',
    goal: 25000,
    raised: 18750,
    category: 'Education',
    image: 'https://images.pexels.com/photos/8535231/pexels-photo-8535231.jpeg?auto=compress&cs=tinysrgb&w=800',
    organizationName: 'Education First Initiative',
    organizationLogo: 'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    location: 'India',
    deadline: '2024-04-30',
    featured: false,
    urgent: false,
    verified: true,
    donorCount: 189,
    updates: [],
    tags: ['education', 'children', 'scholarship', 'poverty', 'schools']
  },
  {
    id: '4',
    title: 'Medical Treatment for Cancer Patients',
    description: 'Help provide life-saving medical treatment and care for cancer patients who cannot afford expensive treatments. Your donation will directly fund chemotherapy, surgery, and post-treatment care. Our comprehensive cancer care program includes early detection screenings, chemotherapy treatments, radiation therapy, surgical procedures, pain management, nutritional support, and psychological counseling. We work with leading oncologists and medical centers to ensure patients receive the best possible care regardless of their financial situation.',
    shortDescription: 'Life-saving medical treatment for cancer patients',
    goal: 100000,
    raised: 67890,
    category: 'Healthcare',
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
    organizationName: 'Hope Cancer Foundation',
    organizationLogo: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    location: 'United States',
    deadline: '2024-05-15',
    featured: true,
    urgent: false,
    verified: true,
    donorCount: 789,
    updates: [
      {
        id: '1',
        title: '50 Patients Treated Successfully',
        content: 'Thanks to your generous donations, we have successfully treated 50 cancer patients this month.',
        date: '2024-01-25'
      }
    ],
    tags: ['healthcare', 'cancer', 'medical', 'treatment', 'patients']
  },
  {
    id: '5',
    title: 'Animal Shelter Expansion Project',
    description: 'Help us expand our animal shelter to accommodate more rescued animals. We need funds to build new facilities, provide medical care, and find loving homes for abandoned pets. Our expansion project will double our capacity from 50 to 100 animals, add a modern veterinary clinic, create specialized areas for puppies and kittens, build outdoor play areas, and establish a training center for adoption preparation. Every rescued animal receives medical care, behavioral training, and lots of love until they find their forever home.',
    shortDescription: 'Expanding animal shelter to save more rescued pets',
    goal: 35000,
    raised: 21400,
    category: 'Animal Welfare',
    image: 'https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg?auto=compress&cs=tinysrgb&w=800',
    organizationName: 'Paws & Hearts Animal Rescue',
    organizationLogo: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    location: 'Canada',
    deadline: '2024-06-30',
    featured: false,
    urgent: false,
    verified: true,
    donorCount: 156,
    updates: [],
    tags: ['animals', 'shelter', 'rescue', 'pets', 'welfare']
  },
  {
    id: '6',
    title: 'Elderly Care and Support Program',
    description: 'Provide essential care and support services for elderly individuals living alone or in need of assistance. Your contribution helps fund home care visits, meal delivery, medical checkups, and social companionship programs. Our comprehensive elderly care program includes daily wellness checks, nutritious meal delivery, medication management, transportation to medical appointments, housekeeping assistance, social activities, and 24/7 emergency support. We serve over 300 senior citizens in our community, ensuring they can age with dignity and remain in their homes.',
    shortDescription: 'Essential care and support for elderly community members',
    goal: 40000,
    raised: 28600,
    category: 'Elder Care',
    image: 'https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=800',
    organizationName: 'Golden Years Foundation',
    organizationLogo: 'https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    location: 'United Kingdom',
    deadline: '2024-04-15',
    featured: false,
    urgent: false,
    verified: true,
    donorCount: 203,
    updates: [],
    tags: ['elderly', 'care', 'support', 'seniors', 'community']
  }
];

export const CampaignProvider = ({ children }) => {
  const [campaigns] = useState(mockCampaigns);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const featuredCampaigns = campaigns.filter(campaign => campaign.featured);

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || campaign.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.deadline) - new Date(a.deadline);
      case 'goal':
        return b.goal - a.goal;
      case 'raised':
        return b.raised - a.raised;
      case 'urgent':
        return b.urgent - a.urgent;
      default:
        return b.featured - a.featured;
    }
  });

  const getCampaignById = (id) => {
    return campaigns.find(campaign => campaign.id === id);
  };

  const addDonation = (campaignId, amount) => {
    // This would normally update the backend
    console.log(`Donation of $${amount} added to campaign ${campaignId}`);
  };

  const searchCampaigns = (query) => {
    return campaigns.filter(campaign => 
      campaign.title.toLowerCase().includes(query.toLowerCase()) ||
      campaign.description.toLowerCase().includes(query.toLowerCase()) ||
      campaign.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
  };

  const value = {
    campaigns,
    featuredCampaigns,
    searchTerm,
    selectedCategory,
    sortBy,
    filteredCampaigns,
    setSearchTerm,
    setSelectedCategory,
    setSortBy,
    getCampaignById,
    addDonation,
    searchCampaigns
  };

  return (
    <CampaignContext.Provider value={value}>
      {children}
    </CampaignContext.Provider>
  );
};