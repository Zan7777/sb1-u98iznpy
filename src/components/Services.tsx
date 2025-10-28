import React, { useState } from 'react';
import { ChevronDown, ChevronUp, User, Users, Utensils, CheckCircle, Video, MapPin, Clock, Star } from 'lucide-react';

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  price: string;
  description: string;
  benefits: string[];
  pros: string[];
  cons: string[];
  includes: string[];
}

const Services: React.FC = () => {
  const [openService, setOpenService] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: 'personal-training',
      icon: <User size={24} />,
      title: '1-on-1 Personal Training',
      subtitle: 'Personalized attention for maximum results',
      price: 'From $80/session',
      description: 'Experience completely customized workouts designed specifically for your body, goals, and fitness level. Get undivided attention, proper form correction, and motivation to push beyond your comfort zone.',
      benefits: [
        'Fully customized workout plans',
        'Real-time form correction',
        'Flexible scheduling',
        'Faster results through focused attention',
        'Adaptable to any fitness level'
      ],
      pros: [
        'Maximum personalization',
        'Undivided trainer attention',
        'Flexible timing',
        'Progress tracking',
        'Injury prevention focus'
      ],
      cons: [
        'Higher investment per session',
        'Limited social interaction',
        'Requires consistent scheduling'
      ],
      includes: ['Initial fitness assessment', 'Custom workout plan', 'Nutrition guidance', 'Progress tracking', '24/7 text support']
    },
    {
      id: 'group-sessions',
      icon: <Users size={24} />,
      title: 'Small Group Training',
      subtitle: 'Community support with personal attention',
      price: 'From $35/session',
      description: 'Train in a supportive environment with 2-4 other women. Enjoy the motivation of group dynamics while still receiving personalized modifications and attention from your trainer.',
      benefits: [
        'Cost-effective training option',
        'Motivating group atmosphere',
        'Build friendships with like-minded women',
        'Still receive individual modifications',
        'Structured class schedule'
      ],
      pros: [
        'More affordable than 1-on-1',
        'Social support and accountability',
        'Fun, energetic atmosphere',
        'Learn from others\' experiences',
        'Regular class schedule'
      ],
      cons: [
        'Less individual attention',
        'Fixed class times',
        'May need to wait for others'
      ],
      includes: ['Group fitness assessment', 'Modified exercises for your level', 'Nutrition tips', 'Group challenges', 'Community support']
    },
    {
      id: 'meal-plans',
      icon: <Utensils size={24} />,
      title: 'Custom Meal Plans (Coming Soon)',
      subtitle: 'Not available yet — requires additional qualification. For now we provide general nutrition guidance only (non-clinical).',
      price: 'From $97/month',
      description: 'Receive personalized nutrition plans that fit your lifestyle, dietary preferences, and fitness goals. Includes meal prep guides, recipes, and ongoing adjustments based on your progress.',
      benefits: [
        'Personalized to your dietary needs',
        'Easy meal prep strategies',
        'Recipe collection with nutritional info',
        'Shopping lists provided',
        'Flexible for busy lifestyles'
      ],
      pros: [
        'Takes guesswork out of eating',
        'Accommodates food preferences',
        'Includes meal prep guidance',
        'Regular plan updates',
        'Educational approach'
      ],
      cons: [
        'Requires meal preparation time',
        'Initial adjustment period',
        'Grocery costs may vary'
      ],
      includes: ['Initial nutrition consultation', 'Custom meal plans', 'Recipe database', 'Shopping lists', 'Monthly plan updates']
    },
    {
      id: 'check-ins',
      icon: <CheckCircle size={24} />,
      title: 'Bi-Weekly Check-Ins',
      subtitle: 'Stay accountable and on track',
      price: 'From $47/session',
      description: 'Regular progress check-ins to assess your results, adjust your program, and maintain motivation. Perfect for those who need guidance but prefer more independence in their training.',
      benefits: [
        'Consistent progress monitoring',
        'Program adjustments as needed',
        'Accountability without daily oversight',
        'Cost-effective ongoing support',
        'Flexible communication options'
      ],
      pros: [
        'Maintains accountability',
        'Regular program updates',
        'More affordable ongoing support',
        'Flexibility between sessions',
        'Progress celebration'
      ],
      cons: [
        'Less frequent direct contact',
        'Requires self-motivation',
        'May need additional resources'
      ],
      includes: ['Progress photos and measurements', 'Program adjustments', 'Goal reassessment', 'Motivation and support', 'Resource recommendations']
    },
    {
      id: 'virtual-training',
      icon: <Video size={24} />,
      title: 'Virtual Coaching & Form Checks',
      subtitle: 'Live video/phone advice for exercise technique, programme tweaks and accountability — information-only, within UK PT scope.',
      price: 'From $60/session',
      description: 'Get all the benefits of personal training from the comfort of your home or while traveling. Live video sessions with real-time feedback and form correction.',
      benefits: [
        'Train from anywhere',
        'No commute time',
        'Comfortable home environment',
        'Same quality as in-person training',
        'Flexible location options'
      ],
      pros: [
        'Ultimate convenience',
        'No travel required',
        'Lower cost than in-person',
        'Comfortable environment',
        'Technology-enhanced tracking'
      ],
      cons: [
        'Requires good internet connection',
        'Limited hands-on correction',
        'Need basic equipment'
      ],
      includes: ['Live video sessions', 'Digital workout plans', 'Form feedback', 'Virtual nutrition coaching', 'App access']
    }
  ];

  const toggleService = (serviceId: string) => {
    setOpenService(openService === serviceId ? null : serviceId);
  };

  return (
    <section id="services" className="py-20 px-4 relative">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Training</span> <span className="text-purple-400 glow-text">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the perfect training option for your lifestyle, goals, and preferences. All services are designed specifically for women.
          </p>
        </div>

        {/* Service Options */}
        <div className="max-w-4xl mx-auto space-y-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-gradient-to-r from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-400/40 transition-all duration-300"
            >
              {/* Service Header */}
              <button
                onClick={() => toggleService(service.id)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-purple-500/5 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-purple-400">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                    <p className="text-gray-400">{service.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  {openService === service.id ? (
                    <ChevronUp className="text-purple-400" size={20} />
                  ) : (
                    <ChevronDown className="text-purple-400" size={20} />
                  )}
                </div>
              </button>

              {/* Service Details */}
              {openService === service.id && (
                <div className="px-6 pb-6 border-t border-purple-500/20 animate-fade-in">
                  <div className="pt-6 space-y-6">
                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed">{service.description}</p>

                    {/* Key Benefits */}
                    <div>
                      <h4 className="text-purple-400 font-semibold mb-3 flex items-center gap-2">
                        <Star size={16} />
                        Key Benefits
                      </h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, index) => (
                          <li key={index} className="text-gray-300 flex items-start gap-2">
                            <CheckCircle className="text-purple-400 flex-shrink-0 mt-0.5" size={16} />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pros and Cons */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-green-400 font-semibold mb-3">Pros</h4>
                        <ul className="space-y-1">
                          {service.pros.map((pro, index) => (
                            <li key={index} className="text-gray-300 text-sm flex items-start gap-2">
                              <span className="text-green-400">+</span>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-orange-400 font-semibold mb-3">Considerations</h4>
                        <ul className="space-y-1">
                          {service.cons.map((con, index) => (
                            <li key={index} className="text-gray-300 text-sm flex items-start gap-2">
                              <span className="text-orange-400">-</span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Includes */}
                    <div>
                      <h4 className="text-purple-400 font-semibold mb-3">What's Included</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.includes.map((item, index) => (
                          <span
                            key={index}
                            className="bg-purple-600/20 border border-purple-500/30 px-3 py-1 rounded-full text-purple-200 text-sm"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <button 
                        className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button flex-1"
                        aria-disabled={service.id === 'meal-plans' ? 'true' : 'false'}
                        style={service.id === 'meal-plans' ? { opacity: 0.6, cursor: 'not-allowed' } : {}}
                      >
                        {service.id === 'meal-plans' ? 'Coming Soon' : 'Schedule Consultation'}
                      </button>
                      <button 
                        className="border border-purple-400 text-purple-400 px-6 py-3 rounded-lg font-semibold hover:bg-purple-400 hover:text-white transition-all duration-300"
                        aria-disabled={service.id === 'meal-plans' ? 'true' : 'false'}
                        style={service.id === 'meal-plans' ? { opacity: 0.6, cursor: 'not-allowed' } : {}}
                      >
                        {service.id === 'meal-plans' ? 'Coming Soon' : 'Learn More'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Transform Your Life?
            </h3>
            <p className="text-gray-300 mb-6">
              Not sure which service is right for you? Every journey starts with a conversation. 
              Book your free consultation to discuss your goals and find the perfect training approach for your lifestyle.
            </p>
            <div className="bg-black/40 border border-purple-500/20 rounded-lg p-4 mb-6">
              <h4 className="text-purple-300 font-semibold mb-2">Your Free Consultation Includes:</h4>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Complete fitness and lifestyle assessment</li>
                <li>• Personalized goal-setting session</li>
                <li>• Custom training recommendations</li>
                <li>• Nutrition guidance overview</li>
                <li>• Clear next steps for your journey</li>
              </ul>
            </div>
          <button className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button">
            Book a Free Consultation
          </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;