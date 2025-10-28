import React, { useState } from 'react';
import { Star, Quote, Award, TrendingUp, Target, Heart } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  age: number;
  program: string;
  duration: string;
  quote: string;
  results: string[];
  rating: number;
}

interface Transformation {
  id: string;
  clientName: string;
  duration: string;
  program: string;
  keyResults: string[];
  beforeAfterText: string;
}

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'testimonials' | 'transformations' | 'credentials'>('testimonials');

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah M.',
      age: 34,
      program: '1-on-1 Personal Training',
      duration: '6 months',
      quote: "Charlie completely changed my relationship with fitness. I went from avoiding the gym to looking forward to every workout. She helped me build confidence I never knew I had.",
      results: ['Lost 11.5 kg', 'Increased strength by 40%', 'Improved sleep quality', 'Boosted energy levels'],
      rating: 5
    },
    {
      id: '2',
      name: 'Michelle K.',
      age: 42,
      program: 'Group Training + Nutrition',
      duration: '4 months',
      quote: "As a busy mom, I thought I'd never have time for myself. Charlie showed me how to make fitness work with my schedule. The group sessions gave me a community of supportive women.",
      results: ['Dropped 2 dress sizes', 'Built lean muscle', 'Improved posture', 'Made lasting friendships'],
      rating: 5
    },
    {
      id: '3',
      name: 'Jessica R.',
      age: 28,
      program: 'Virtual Training',
      duration: '8 months',
      quote: "Working with Charlie virtually was perfect for my schedule. She made every session challenging and fun. I've never been stronger or more confident in my body.",
      results: ['Gained 5 lbs of muscle', 'Increased flexibility', 'Improved mental health', 'Learned proper form'],
      rating: 5
    },
    {
      id: '4',
      name: 'Lisa T.',
      age: 55,
      program: '1-on-1 Personal Training + Nutrition Advice',
      duration: '1 year',
      quote: "I thought it was too late to start at 55, but Charlie proved me wrong. She adapted everything for my needs and helped me feel stronger than I did in my 30s.",
      results: ['Improved bone density', 'Better balance', 'Increased energy', 'Healthier relationship with food'],
      rating: 5
    }
  ];

  const transformations: Transformation[] = [
    {
      id: '1',
      clientName: 'Amanda P.',
      duration: '9 months',
      program: 'Complete Transformation Package',
      keyResults: [
        'Lost 16 kg of fat while gaining 3.5 kg of muscle',
        'Went from unable to do a push-up to deadlifting 68 kg',
        'Reduced waist measurement by 6 inches',
        'Improved cardiovascular health markers'
      ],
      beforeAfterText: 'From feeling weak and tired to becoming the strongest version of herself'
    },
    {
      id: '2',
      clientName: 'Rachel S.',
      duration: '6 months',
      program: 'Strength & Confidence Building',
      keyResults: [
        'Built visible muscle definition in arms and shoulders',
        'Increased squat strength from bodyweight to 54.5 kg',
        'Improved posture and reduced back pain',
        'Gained confidence to try new activities'
      ],
      beforeAfterText: 'Transformed from gym-intimidated to gym-confident'
    },
    {
      id: '3',
      clientName: 'Maria L.',
      duration: '12 months',
      program: 'Postpartum Recovery & Strength',
      keyResults: [
        'Safely returned to fitness after pregnancy',
        'Regained core strength and stability',
        'Lost baby weight while maintaining energy for motherhood',
        'Developed sustainable healthy habits'
      ],
      beforeAfterText: 'From struggling with postpartum recovery to feeling like herself again'
    }
  ];

  const credentials = [
    {
      icon: <Award className="text-purple-400" size={32} />,
      title: 'ACSM Certified Personal Trainer',
      description: 'American College of Sports Medicine certification - the gold standard in fitness',
      year: '2019'
    },
    {
      icon: <Heart className="text-purple-400" size={32} />,
      title: 'Precision Nutrition Coach',
      description: 'Level 1 Nutrition Certification for evidence-based nutrition guidance',
      year: '2020'
    },
    {
      icon: <Target className="text-purple-400" size={32} />,
      title: 'Women\'s Fitness Specialist',
      description: 'Specialized training in female physiology and fitness needs',
      year: '2021'
    },
    {
      icon: <TrendingUp className="text-purple-400" size={32} />,
      title: 'Corrective Exercise Specialist',
      description: 'Advanced training in movement assessment and injury prevention',
      year: '2022'
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            className={star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="portfolio" className="py-20 px-4 relative">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Real</span> <span className="text-purple-400 glow-text">Results</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See the amazing transformations and hear from women who've discovered their strength with Active Aura.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('testimonials')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'testimonials'
                ? 'bg-gradient-to-r from-purple-600 to-purple-400 text-white shadow-lg shadow-purple-500/50'
                : 'border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white'
            }`}
          >
            Client Stories
          </button>
          <button
            onClick={() => setActiveTab('transformations')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'transformations'
                ? 'bg-gradient-to-r from-purple-600 to-purple-400 text-white shadow-lg shadow-purple-500/50'
                : 'border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white'
            }`}
          >
            Transformations
          </button>
          <button
            onClick={() => setActiveTab('credentials')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'credentials'
                ? 'bg-gradient-to-r from-purple-600 to-purple-400 text-white shadow-lg shadow-purple-500/50'
                : 'border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white'
            }`}
          >
            Credentials
          </button>
        </div>

        {/* Content Sections */}
        <div className="max-w-6xl mx-auto">
          {/* Testimonials */}
          {activeTab === 'testimonials' && (
            <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-gradient-to-br from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-xl p-6 hover:border-purple-400/40 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">Age {testimonial.age} • {testimonial.program}</p>
                    </div>
                    {renderStars(testimonial.rating)}
                  </div>
                  
                  <div className="mb-4">
                    <Quote className="text-purple-400 mb-2" size={24} />
                    <p className="text-gray-300 leading-relaxed italic">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  
                  <div className="border-t border-purple-500/20 pt-4">
                    <p className="text-purple-300 font-semibold mb-2">Results after {testimonial.duration}:</p>
                    <ul className="space-y-1">
                      {testimonial.results.map((result, index) => (
                        <li key={index} className="text-gray-300 text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Transformations */}
          {activeTab === 'transformations' && (
            <div className="space-y-8 animate-fade-in">
              {transformations.map((transformation) => (
                <div
                  key={transformation.id}
                  className="bg-gradient-to-br from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-400/40 transition-all duration-300"
                >
                  <div className="p-6">
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Before/After Placeholder */}
                      <div className="space-y-4">
                        <h4 className="font-bold text-white text-xl">{transformation.clientName}</h4>
                        <p className="text-purple-300 font-semibold">{transformation.program}</p>
                        <p className="text-gray-400">Duration: {transformation.duration}</p>
                        
                        <div className="bg-black/40 border border-purple-500/20 rounded-lg p-4 text-center">
                          <div className="w-full h-32 bg-gradient-to-r from-purple-600/20 to-purple-400/20 rounded-lg flex items-center justify-center mb-3">
                            <span className="text-purple-300">Before & After Photos</span>
                          </div>
                          <p className="text-gray-300 text-sm italic">
                            {transformation.beforeAfterText}
                          </p>
                        </div>
                      </div>
                      
                      {/* Results */}
                      <div>
                        <h5 className="font-bold text-purple-300 mb-4 flex items-center gap-2">
                          <TrendingUp size={20} />
                          Key Results
                        </h5>
                        <ul className="space-y-3">
                          {transformation.keyResults.map((result, index) => (
                            <li key={index} className="text-gray-300 flex items-start gap-3">
                              <span className="w-6 h-6 bg-purple-600/20 border border-purple-500/30 rounded-full flex items-center justify-center text-purple-400 text-xs font-bold flex-shrink-0 mt-0.5">
                                {index + 1}
                              </span>
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Credentials */}
          {activeTab === 'credentials' && (
            <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
              {credentials.map((credential, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-xl p-6 hover:border-purple-400/40 transition-all duration-300 text-center"
                >
                  <div className="mb-4">
                    {credential.icon}
                  </div>
                  <h4 className="font-bold text-white text-lg mb-2">{credential.title}</h4>
                  <p className="text-gray-300 mb-4">{credential.description}</p>
                  <span className="inline-block bg-purple-600/20 border border-purple-500/30 px-3 py-1 rounded-full text-purple-200 text-sm">
                    Certified {credential.year}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-gray-300 mb-6">
              Join these amazing women who've transformed their lives through fitness. 
              Your journey to strength and confidence starts with a single conversation.
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button">
              Start Your Transformation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;