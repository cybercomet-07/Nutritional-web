import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { 
  ChartBarIcon, 
  CalendarIcon, 
  ClipboardDocumentListIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';

export const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <ChartBarIcon className="w-6 h-6" />,
      title: 'Track Your Progress',
      description: 'Monitor your health journey with detailed analytics and insights.',
      link: '/progress'
    },
    {
      icon: <CalendarIcon className="w-6 h-6" />,
      title: 'Meal Planning',
      description: 'Plan your meals ahead with our interactive calendar and recipe suggestions.',
      link: '/meal-planner'
    },
    {
      icon: <ClipboardDocumentListIcon className="w-6 h-6" />,
      title: 'Nutrition Stats',
      description: 'Get detailed breakdown of your nutritional intake and recommendations.',
      link: '/nutrition-stats'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Your Personal Nutrition Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Take control of your health journey with our comprehensive nutrition tracking and meal planning tools.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/login')}
            className="mr-4"
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate('/about')}
          >
            Learn More
          </Button>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <Card
              key={index}
              variant="interactive"
              onClick={() => navigate(feature.link)}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {feature.description}
              </p>
              <div className="flex items-center justify-center text-primary-600 hover:text-primary-700">
                Learn More <ArrowRightIcon className="w-4 h-4 ml-2" />
              </div>
            </Card>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join thousands of users who have transformed their lifestyle with our nutrition tracking tools.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/signup')}
            className="inline-flex items-center"
          >
            Create Free Account
            <ArrowRightIcon className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}; 