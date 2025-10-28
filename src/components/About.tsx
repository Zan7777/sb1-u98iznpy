import React from 'react';
import { Award, Heart, Target, Users, ExternalLink, X } from 'lucide-react';

const About: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalContent, setModalContent] = React.useState<{ type: 'image' | 'pdf'; src: string; alt: string } | null>(null);

  const openModal = (type: 'image' | 'pdf', src: string, alt: string) => {
    setModalContent({ type, src, alt });
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalContent(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet <span className="text-purple-400 glow-text">Charli Rose</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your dedicated fitness partner, committed to empowering women through personalized training and genuine support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="text-center">
            <div className="relative inline-block">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-purple-600 to-purple-400 rounded-full p-1 glow-border">
                <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center">
                  <img 
                    src="/IMG_3792.jpeg" 
                    alt="Charlie Rose - Personal Trainer" 
                   className="w-full h-full object-cover rounded-full object-top"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-purple-600 p-3 rounded-full glow-button">
                <Award className="text-white" size={24} />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <div className="bg-purple-600/10 border border-purple-500/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-purple-400 mb-4">My Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                I believe every woman deserves to feel strong, confident, and empowered in her own body. Through personalized training, 
                nutritional guidance, and unwavering support, I help women of all backgrounds achieve their fitness goals while building 
                a healthier relationship with movement and self-care.
              </p>
            </div>

            {/* Qualifications */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-black/40 border border-purple-500/20 rounded-xl p-4 text-center hover:border-purple-400/40 transition-colors">
                <Award className="text-purple-400 mx-auto mb-2" size={32} />
                <h4 className="font-semibold text-white mb-1">Level 3 Personal Trainer (UK)</h4>
                <p className="text-gray-400 text-sm">Transcend Awards • CIMSPA recognised</p>
              </div>
              
              <div className="bg-black/40 border border-purple-500/20 rounded-xl p-4 text-center hover:border-purple-400/40 transition-colors">
                <Heart className="text-purple-400 mx-auto mb-2" size={32} />
                <h4 className="font-semibold text-white mb-1">General Nutrition Guidance</h4>
                <p className="text-gray-400 text-sm">Information-only; non-clinical (within UK PT scope)</p>
              </div>
              
              <div className="bg-black/40 border border-purple-500/20 rounded-xl p-4 text-center hover:border-purple-400/40 transition-colors">
                <Users className="text-purple-400 mx-auto mb-2" size={32} />
                <h4 className="font-semibold text-white mb-1">Women's Fitness Focus</h4>
                <p className="text-gray-400 text-sm">Specialized Training</p>
              </div>
              
              <div className="bg-black/40 border border-purple-500/20 rounded-xl p-4 text-center hover:border-purple-400/40 transition-colors">
                <Target className="text-purple-400 mx-auto mb-2" size={32} />
                <h4 className="font-semibold text-white mb-1">Goal-Oriented Approach</h4>
                <p className="text-gray-400 text-sm">Results-Driven Methods</p>
              </div>
            </div>

            {/* Personal Touch */}
            <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-6">
              <h4 className="font-bold text-purple-300 mb-3">Why I Do This</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                "Fitness isn't about fitting into society's expectations—it's about discovering your own strength and celebrating what your body can achieve. 
                I've seen countless women transform not just physically, but mentally and emotionally. That's the real magic of this journey, 
                and I'm here to guide you every step of the way."
              </p>
            </div>
          </div>
        </div>

        {/* Certificates & Qualifications Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-white">Certificates &</span> <span className="text-purple-400">Qualifications</span>
            </h3>
            <p className="text-gray-300">
              Verified credentials so you know you're in safe hands.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start max-w-4xl mx-auto">
            {/* Certificate Thumbnail */}
            <div className="text-center md:text-left">
              <button
                onClick={() => openModal('image', '/assets/certificates/level3-transcend-charlie.jpg', 'Transcend Level 3 PT Certificate for Charli Pallett (awarded 16 Jan 2025)')}
                className="group relative inline-block"
              >
                <div className="w-64 h-80 mx-auto md:mx-0 bg-gradient-to-br from-purple-600/20 to-purple-400/20 border border-purple-500/30 rounded-lg shadow-lg hover:shadow-xl hover:border-purple-400/50 transition-all duration-300 flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <Award className="text-purple-400 mx-auto mb-2" size={48} />
                    <p className="text-purple-300 font-semibold">Certificate Thumbnail</p>
                    <p className="text-gray-400 text-sm mt-2">Click to view</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                  <div className="bg-black/80 px-3 py-1 rounded-full">
                    <span className="text-white text-sm">View Certificate</span>
                  </div>
                </div>
              </button>
            </div>

            {/* Accordion */}
            <div className="space-y-4">
              <details className="bg-gradient-to-br from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-lg hover:border-purple-400/40 transition-colors">
                <summary className="cursor-pointer p-4 font-semibold text-purple-400 hover:text-purple-300 transition-colors list-none">
                  <div className="flex items-center justify-between">
                    <span>Level 3 Diploma in Gym Instructing & Personal Training — Transcend Awards</span>
                    <span className="text-purple-400">+</span>
                  </div>
                </summary>
                <div className="px-4 pb-4 pt-2 border-t border-purple-500/20">
                  <div className="space-y-3 text-gray-300">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span><strong className="text-purple-300">Awarded:</strong> 16 Jan 2025</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span><strong className="text-purple-300">Name on certificate:</strong> Charli Pallett (legal name; site uses "Charlie Rose")</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span><strong className="text-purple-300">Scope:</strong> Qualified to deliver 1:1 personal training, bespoke programming, and general nutrition/lifestyle guidance (non-clinical).</span>
                      </li>
                    </ul>
                    
                    <div className="pt-3">
                      <a
                        href="https://transcend.creatiogreen.com/public/validate"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-500/30 text-purple-300 px-4 py-2 rounded-lg hover:bg-purple-600/30 hover:border-purple-400/50 transition-all duration-300 text-sm font-medium"
                      >
                        <ExternalLink size={14} />
                        Validate credential
                      </a>
                    </div>
                    
                    <div className="pt-3">
                      <p className="text-purple-300 font-medium mb-2">Key units covered:</p>
                      <p className="text-sm text-gray-400">
                        Anatomy & Movement, Exercise Technique & Supervision, Behaviour Change & Client Experience, 
                        Nutrition Intervention (general guidance), PT Practice & Enterprise.
                      </p>
                    </div>
                  </div>
                </div>
              </details>
              
              {/* Name Note */}
              <p className="text-gray-500 text-sm italic">
                Note: Certificates may show Charli Pallett (legal name). Charlie Rose is the professional name used on this site.
              </p>
            </div>
          </div>

          {/* Small Print */}
          <div className="text-center mt-8">
            <p className="text-gray-500 text-xs max-w-3xl mx-auto">
              Coaching is delivered within UK PT scope of practice and is not medical advice. See our Privacy Policy and Terms for details.
            </p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && modalContent && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="relative max-w-4xl max-h-full w-full">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-purple-400 transition-colors"
            >
              <X size={32} />
            </button>
            
            {modalContent.type === 'image' ? (
              <img
                src={modalContent.src}
                alt={modalContent.alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
            ) : (
              <iframe
                src={modalContent.src}
                title={modalContent.alt}
                className="w-full h-[80vh] rounded-lg"
              />
            )}
            
            <div className="mt-4 text-center">
              <p className="text-white text-sm">{modalContent.alt}</p>
              <div className="flex gap-4 justify-center mt-3">
                <button
                  onClick={() => openModal('pdf', '/assets/certificates/level3-transcend-charlie.pdf', 'Level 3 Personal Training Certificate PDF')}
                  className="text-purple-400 hover:text-purple-300 text-sm underline"
                >
                  View PDF Version
                </button>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-white text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;