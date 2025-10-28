import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Calendar, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-gradient-to-t from-black to-purple-900/20 pt-20 pb-8 relative">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4">
        {/* Contact Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Ready to Start Your</span>
            <br />
            <span className="text-purple-400 glow-text">Transformation?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Book your free consultation today. Let's discuss your goals and create a plan that works for your lifestyle.
          </p>
          
          {/* Booking CTA */}
          <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-8 max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl font-bold text-white mb-4">Free Consultation Includes:</h3>
            <ul className="text-left space-y-2 mb-6 max-w-md mx-auto">
              <li className="text-gray-300 flex items-start gap-2">
                <span className="text-purple-400">•</span>
                Complete fitness assessment
              </li>
              <li className="text-gray-300 flex items-start gap-2">
                <span className="text-purple-400">•</span>
                Goal setting and program overview
              </li>
              <li className="text-gray-300 flex items-start gap-2">
                <span className="text-purple-400">•</span>
                Personalized recommendations
              </li>
              <li className="text-gray-300 flex items-start gap-2">
                <span className="text-purple-400">•</span>
                No pressure, just conversation
              </li>
            </ul>
            
            <button className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button flex items-center gap-2 mx-auto">
              <Calendar size={20} />
              Book Your Free Consultation
            </button>
            
            <p className="text-gray-400 text-sm mt-4">
              Note: Google Calendar integration would be implemented here
            </p>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-white">Active</span>
              <span className="text-purple-400">Aura</span>
            </div>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              Empowering women through personalized fitness training, nutrition guidance, and unwavering support.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <Mail size={16} className="text-purple-400" />
                <a 
                  href="mailto:Charlipallett2023@icloud.com?subject=Fitness Training Inquiry&body=Hi Charlie, I'm interested in learning more about your personal training services."
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  Charlipallett2023@icloud.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Phone size={16} className="text-purple-400" />
                <a 
                  href="tel:+447398136197"
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  +447398136197
                </a>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <MapPin size={16} className="text-purple-400" />
                United Kingdom - Scotland - Kirkcaldy
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => scrollToSection('#about')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  About Charlie
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#services')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Training Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#resources')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Free Workout Plans
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#blog')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Blog & Tips
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#portfolio')}
                  className="text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Success Stories
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300">1-on-1 Personal Training</li>
              <li className="text-gray-300">Small Group Sessions</li>
              <li className="text-gray-300">Virtual Training</li>
              <li className="text-gray-300">Custom Meal Plans</li>
              <li className="text-gray-300">Progress Check-ins</li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-bold text-white mb-4">Follow the Journey</h4>
            <p className="text-gray-300 text-sm mb-4">
              Join our community for daily motivation, tips, and behind-the-scenes content.
            </p>
            
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-purple-600/20 border border-purple-500/30 rounded-full flex items-center justify-center hover:bg-purple-600/40 hover:border-purple-400/60 transition-colors group"
              >
                <Instagram size={18} className="text-purple-400 group-hover:text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-purple-600/20 border border-purple-500/30 rounded-full flex items-center justify-center hover:bg-purple-600/40 hover:border-purple-400/60 transition-colors group"
              >
                <Facebook size={18} className="text-purple-400 group-hover:text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-purple-600/20 border border-purple-500/30 rounded-full flex items-center justify-center hover:bg-purple-600/40 hover:border-purple-400/60 transition-colors group"
              >
                <Youtube size={18} className="text-purple-400 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Active Aura. All rights reserved. | Empowering women through fitness.
            </p>
            
            <div className="flex items-center gap-6">
              <button 
                onClick={scrollToTop}
                className="text-gray-400 hover:text-purple-400 transition-colors flex items-center gap-1 text-sm"
              >
                <ArrowUp size={16} />
                Back to Top
              </button>
              
              <div className="flex gap-4 text-sm">
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-12 pt-8 border-t border-purple-500/10">
          <p className="text-purple-300 font-semibold mb-2">
            Your strongest self is just one conversation away.
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button">
            Let's Get Started
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;