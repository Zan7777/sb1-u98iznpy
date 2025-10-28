import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Download, Mail, BookOpen, Star, Clock, X } from 'lucide-react';

interface Plan {
  id: string;
  title: string;
  badges: string[];
  overview: string[];
  pros: string[];
  cons: string[];
}

const Resources: React.FC = () => {
  const [openPlan, setOpenPlan] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    marketingOptIn: false,
    consentRequired: false,
    company: '' // honeypot
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');

  const plans: Plan[] = [
    {
      id: 'weight-loss',
      title: '7-Day Weight Loss Program',
      badges: ['Beginner', '7 days', 'No equipment'],
      overview: [
        '5 short, low-impact circuits (20–30 mins) + 2 active-recovery days',
        'Daily step goal suggestions and gentle habit cues',
        'Food-first guidance to support a modest calorie deficit'
      ],
      pros: [
        'Easy to start; zero equipment; joints-friendly progressions',
        'Sustainable habits instead of extremes',
        'Clear wins you can track in one week'
      ],
      cons: [
        'Designed as a kick-start, not a personalised plan',
        'Visible change in 7 days is modest',
        'Not suitable for unmanaged injuries or medical conditions'
      ]
    },
    {
      id: 'hourglass',
      title: '7-Day Hourglass Program',
      badges: ['Beginner–Intermediate', '7 days', 'Mini-band optional'],
      overview: [
        'Glute-focused strength, core stability and posture work',
        'Technique cues to improve activation and alignment',
        'Optional band progressions for added challenge'
      ],
      pros: [
        'Targets posterior chain & hip stability for shape and support',
        'Time-efficient sessions (25–35 mins)',
        'Home-friendly with clear form notes'
      ],
      cons: [
        'No spot-fat reduction (shape comes from training + habits)',
        'DOMS likely for newer lifters',
        'Needs consistency beyond 7 days for visible changes'
      ]
    },
    {
      id: 'endurance',
      title: '7-Day Endurance Program',
      badges: ['Beginner', '7 days', 'No equipment'],
      overview: [
        'Progressive low-impact cardio (walk/jog intervals or step circuits)',
        'Breathing & pacing cues to build aerobic base',
        'Recovery guidance and RPE targets'
      ],
      pros: [
        'Builds stamina without high impact',
        'Simple, trackable progress',
        'Complements strength work'
      ],
      cons: [
        'Minimal strength-gain focus',
        'A few days run 30–35 mins',
        'Not for those advised to limit cardio without clearance'
      ]
    },
    {
      id: 'aerobic-fitness',
      title: '7-Day Aerobic Fitness Program',
      badges: ['Beginner', '7 days', 'No equipment'],
      overview: [
        'Short heart-healthy circuits (15–25 mins) with gentle intervals',
        'Mobility primers to warm up safely',
        'Daily cool-down and breathwork prompts'
      ],
      pros: [
        'Fast sessions that fit busy schedules',
        'Improves energy and mood',
        'Low coordination barrier'
      ],
      cons: [
        'Not a HIIT shred; intensity stays moderate',
        'Limited hypertrophy stimulus',
        'Requires ongoing practice for lasting gains'
      ]
    },
    {
      id: 'at-home-abs',
      title: '7-Day At-Home Abs',
      badges: ['Beginner', '7 days', 'Mat only'],
      overview: [
        'Core stability & anti-rotation work for posture and back support',
        'Form cues to protect the lower back',
        'Gentle progressions with optional holds'
      ],
      pros: [
        'No equipment; easy to repeat',
        'Great for posture and everyday strength',
        'Bite-size sessions (10–20 mins)'
      ],
      cons: [
        'Won\'t create visible abs in 7 days',
        'Skip if you have acute back pain without clearance',
        'Works best alongside whole-body training & nutrition'
      ]
    }
  ];

  const getBadgeColor = (badge: string) => {
    if (badge.includes('Beginner')) return 'bg-green-500/20 text-green-400 border-green-500/30';
    if (badge.includes('Intermediate')) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    if (badge.includes('Advanced')) return 'bg-red-500/20 text-red-400 border-red-500/30';
    return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
  };

  const togglePlan = (planId: string) => {
    setOpenPlan(openPlan === planId ? null : planId);
  };

  const openModal = (planTitle: string) => {
    setSelectedPlan(planTitle);
    setIsModalOpen(true);
    setFormData({
      firstName: '',
      email: '',
      marketingOptIn: false,
      consentRequired: false,
      company: ''
    });
    setFormErrors({});
    setSubmitSuccess(false);
    setSubmitError('');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPlan('');
    setSubmitSuccess(false);
    setSubmitError('');
    setDownloadUrl('');
    document.body.style.overflow = 'unset';
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.consentRequired) {
      errors.consentRequired = 'You must acknowledge this disclaimer to continue';
    }
    
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Honeypot check
    if (formData.company) {
      return; // Block submission if honeypot is filled
    }
    
    const errors = validateForm();
    setFormErrors(errors);
    
    if (Object.keys(errors).length > 0) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitError('');
    
    const payload = {
      firstName: formData.firstName,
      email: formData.email,
      plan: selectedPlan,
      marketingOptIn: formData.marketingOptIn,
      source: 'free-resources',
      timestamp: new Date().toISOString(),
      honeypot: formData.company
    };
    
    try {
      const response = await fetch('[WEBHOOK_URL]', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });
      
      if (response.ok) {
        const result = await response.json();
        if (result.status === 'ok') {
          setSubmitSuccess(true);
          if (result.downloadUrl) {
            setDownloadUrl(result.downloadUrl);
          }
        } else {
          throw new Error('Submission failed');
        }
      } else {
        throw new Error('Network error');
      }
    } catch (error) {
      setSubmitError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const isFormValid = formData.firstName.trim() && 
                     formData.email.trim() && 
                     /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
                     formData.consentRequired;

  return (
    <section id="resources" className="py-20 px-4 relative">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Free <span className="text-purple-400 glow-text">Workout Plans</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Get instant access to professionally designed workout plans. Each plan includes detailed exercises, 
            sets, reps, and progression guides - completely free!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full text-purple-200 flex items-center gap-2">
              <BookOpen size={16} />
              5 Complete Plans
            </span>
            <span className="bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full text-purple-200 flex items-center gap-2">
              <Clock size={16} />
              7-Day Programs
            </span>
            <span className="bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full text-purple-200 flex items-center gap-2">
              <Download size={16} />
              PDF Downloads
            </span>
          </div>
        </div>

        {/* Accordion List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-gradient-to-r from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-400/40 transition-all duration-300 group"
            >
              <button
                className="cursor-pointer p-6 flex items-center justify-between hover:bg-purple-500/5 transition-colors list-none focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-inset"
                onClick={(e) => {
                  e.preventDefault();
                  togglePlan(plan.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    togglePlan(plan.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-expanded={openPlan === plan.id}
              >
                <div className="flex-1 text-left">
                  <h3 className="text-xl font-bold text-white mb-3">{plan.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {plan.badges.map((badge, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 rounded-full text-sm font-medium border ${getBadgeColor(badge)}`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="ml-4">
                  {openPlan === plan.id ? (
                    <ChevronUp className="text-purple-400" size={20} />
                  ) : (
                    <ChevronDown className="text-purple-400" size={20} />
                  )}
                </div>
              </button>

              {openPlan === plan.id && (
                <div className="px-6 pb-6 border-t border-purple-500/20 animate-fade-in">
                  <div className="pt-6 space-y-6">
                    {/* Overview */}
                    <div>
                      <h4 className="text-purple-400 font-semibold mb-3 flex items-center gap-2">
                        <Star size={16} />
                        Overview
                      </h4>
                      <ul className="space-y-2">
                        {plan.overview.map((item, index) => (
                          <li key={index} className="text-gray-300 flex items-start gap-2">
                            <span className="text-purple-400 flex-shrink-0 mt-1">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pros and Cons */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-green-400 font-semibold mb-3">Pros</h4>
                        <ul className="space-y-2">
                          {plan.pros.map((pro, index) => (
                            <li key={index} className="text-gray-300 text-sm flex items-start gap-2">
                              <span className="text-green-400 flex-shrink-0">+</span>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-orange-400 font-semibold mb-3">Cons</h4>
                        <ul className="space-y-2">
                          {plan.cons.map((con, index) => (
                            <li key={index} className="text-gray-300 text-sm flex items-start gap-2">
                              <span className="text-orange-400 flex-shrink-0">-</span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="text-xs text-gray-500 italic border-t border-purple-500/10 pt-4">
                      Education only. Not dietetic or medical advice. Check with your GP if you have any condition, injury, are pregnant/postnatal, or unsure about exercising.
                    </div>

                    {/* CTA Button */}
                    <div className="pt-2">
                      <button
                        onClick={() => openModal(plan.title)}
                        className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button flex items-center gap-2"
                      >
                        <Mail size={16} />
                        Get the full 7-day plan
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Free guides for education only; not tailored or medical advice.
          </p>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-black border border-purple-500/30 rounded-xl p-8 max-w-md w-full relative">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-400 rounded p-1"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {!submitSuccess ? (
                <>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Get your plan by email
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Honeypot field */}
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      style={{ position: 'absolute', left: '-9999px' }}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {/* First Name */}
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                        First name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white focus:ring-1 transition-colors ${
                          formErrors.firstName
                            ? 'border-red-500 focus:border-red-400 focus:ring-red-400'
                            : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-400'
                        }`}
                        placeholder="Enter your first name"
                        required
                        aria-invalid={!!formErrors.firstName}
                        aria-describedby={formErrors.firstName ? 'firstName-error' : undefined}
                      />
                      {formErrors.firstName && (
                        <p id="firstName-error" className="text-red-400 text-sm mt-1" role="alert">
                          {formErrors.firstName}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email address <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white focus:ring-1 transition-colors ${
                          formErrors.email
                            ? 'border-red-500 focus:border-red-400 focus:ring-red-400'
                            : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-400'
                        }`}
                        placeholder="Enter your email"
                        required
                        aria-invalid={!!formErrors.email}
                        aria-describedby={formErrors.email ? 'email-error' : undefined}
                      />
                      {formErrors.email && (
                        <p id="email-error" className="text-red-400 text-sm mt-1" role="alert">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    {/* Required Consent */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.consentRequired}
                          onChange={(e) => handleInputChange('consentRequired', e.target.checked)}
                          className="mt-1 accent-purple-400 focus:ring-2 focus:ring-purple-400"
                          required
                          aria-invalid={!!formErrors.consentRequired}
                          aria-describedby={formErrors.consentRequired ? 'consent-error' : undefined}
                        />
                        <span className="text-gray-300 text-sm">
                          I understand this plan is general guidance and not medical advice. <span className="text-red-400">*</span>
                        </span>
                      </label>
                      {formErrors.consentRequired && (
                        <p id="consent-error" className="text-red-400 text-sm mt-1" role="alert">
                          {formErrors.consentRequired}
                        </p>
                      )}
                    </div>

                    {/* Optional Marketing */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.marketingOptIn}
                          onChange={(e) => handleInputChange('marketingOptIn', e.target.checked)}
                          className="mt-1 accent-purple-400 focus:ring-2 focus:ring-purple-400"
                        />
                        <span className="text-gray-300 text-sm">
                          Send me occasional tips and offers from Charlie Rose.
                        </span>
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={!isFormValid || isSubmitting}
                      className={`w-full px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                        isFormValid && !isSubmitting
                          ? 'bg-gradient-to-r from-purple-600 to-purple-400 text-white hover:shadow-lg hover:shadow-purple-500/50 glow-button'
                          : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Download size={16} />
                          Send me the 7-day plan
                        </>
                      )}
                    </button>

                    {/* Error Message */}
                    {submitError && (
                      <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3 text-red-300 text-sm" role="alert">
                        {submitError}
                      </div>
                    )}
                  </form>
                </>
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Download className="text-green-400" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Thanks! Check your inbox.
                  </h3>
                  <div className="space-y-3">
                    {downloadUrl && (
                      <a
                        href={downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full bg-gradient-to-r from-purple-600 to-purple-400 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button"
                      >
                        Download now
                      </a>
                    )}
                    <button
                      onClick={closeModal}
                      className="w-full border border-purple-400 text-purple-400 px-6 py-3 rounded-lg font-semibold hover:bg-purple-400 hover:text-white transition-all duration-300"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom CTA - unchanged */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want More Personalized Guidance?
            </h3>
            <p className="text-gray-300 mb-6">
              These free plans are just the beginning. Get a custom workout plan designed specifically 
              for your goals, fitness level, and preferences with personal training.
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button">
              Book Your Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resources;