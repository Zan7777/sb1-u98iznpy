import React from 'react';
import { ArrowRight, Star, Users, Award } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="container mx-auto text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 opacity-80">
            <div className="flex items-center gap-2 text-purple-300">
              <Award size={20} />
              <span className="text-sm">Certified Trainer</span>
            </div>
            <div className="flex items-center gap-2 text-purple-300">
              <Users size={20} />
              <span className="text-sm">100+ Women Transformed</span>
            </div>
            <div className="flex items-center gap-2 text-purple-300">
              <Star size={20} />
              <span className="text-sm">5-Star Rated</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight animate-fade-in">
            <span className="text-white">This Is Your Place to Become</span>
            <br />
            <span className="text-purple-400 glow-text">Who You're Meant to Be.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-lg text-gray-300 mb-8 leading-relaxed animate-fade-in" style={{ animationDelay: '0.3s' }}>
            For every woman who's ever doubted herself — here, you'll find strength, confidence, and the freedom to love the body and life you create.
          </p>

          {/* Key Benefits */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <span className="bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full text-purple-200">
              Women-Only Training
            </span>
            <span className="bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full text-purple-200">
              All Fitness Levels Welcome
            </span>
            <span className="bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full text-purple-200">
              In-Person & Virtual Options
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.9s' }}>
            <button
              onClick={scrollToContact}
              className="border-2 border-purple-400 text-purple-400 px-8 py-4 rounded-full font-bold text-lg hover:text-white hover:border-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 animate-pulse flex items-center gap-2 w-full sm:w-auto"
            >
              Book Your FREE Consultation
              <ArrowRight size={20} />
            </button>
            
            <button
              onClick={scrollToAbout}
              className="border-2 border-purple-400 text-purple-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-400 hover:text-white transition-all duration-300 w-full sm:w-auto"
            >
              Learn More About Charlie
            </button>
          </div>

          {/* Trust Statement */}
          <p className="text-gray-400 text-sm mt-8 animate-fade-in" style={{ animationDelay: '1.2s' }}>
            🔒 No pressure, no judgment - just a conversation about your goals
          </p>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-purple-600/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-1/4 right-10 w-16 h-16 bg-purple-400/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
    </section>
  );
};

export default Hero;