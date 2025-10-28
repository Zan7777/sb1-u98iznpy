import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const ValueHub: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [expandedTile, setExpandedTile] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const animationRef = useRef<number>();

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Mouse tracking for parallax
  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        setMousePosition({
          x: (e.clientX - centerX) / rect.width * 6,
          y: (e.clientY - centerY) / rect.height * 6
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  // Canvas animation for liquid field background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const animate = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      
      // Create morphing blobs
      const blob1X = width * 0.3 + Math.sin(time * 0.02) * 40;
      const blob1Y = height * 0.4 + Math.cos(time * 0.025) * 30;
      const blob2X = width * 0.7 + Math.sin(time * 0.018) * 35;
      const blob2Y = height * 0.6 + Math.cos(time * 0.022) * 25;
      
      // Blob 1
      const gradient1 = ctx.createRadialGradient(blob1X, blob1Y, 0, blob1X, blob1Y, 120);
      gradient1.addColorStop(0, 'rgba(139, 92, 246, 0.12)');
      gradient1.addColorStop(1, 'rgba(139, 92, 246, 0)');
      
      ctx.fillStyle = gradient1;
      ctx.beginPath();
      ctx.arc(blob1X, blob1Y, 120, 0, Math.PI * 2);
      ctx.fill();
      
      // Blob 2
      const gradient2 = ctx.createRadialGradient(blob2X, blob2Y, 0, blob2X, blob2Y, 100);
      gradient2.addColorStop(0, 'rgba(168, 85, 247, 0.08)');
      gradient2.addColorStop(1, 'rgba(168, 85, 247, 0)');
      
      ctx.fillStyle = gradient2;
      ctx.beginPath();
      ctx.arc(blob2X, blob2Y, 100, 0, Math.PI * 2);
      ctx.fill();
      
      time++;
      animationRef.current = requestAnimationFrame(animate);
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [prefersReducedMotion]);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getConsultationHref = (stage: string) => {
    return `#contact?stage=${stage}`;
  };

  const handleTileClick = (tileId: string) => {
    setExpandedTile(expandedTile === tileId ? null : tileId);
  };

  const handleKeyDown = (e: React.KeyboardEvent, tileId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleTileClick(tileId);
    }
    if (e.key === 'Escape') {
      setExpandedTile(null);
    }
  };

  const tiles = [
    {
      id: 'calm-start',
      title: 'Calm Start',
      subline: 'Brand new or feeling shy? Start softly.',
      microGuide: {
        bestMoves: '10–20 min low-impact sessions; learn 5 basic patterns; short walks.',
        howWeHelp: ['1:1 Personal Training', 'Virtual Coaching & Form Checks', 'Free 7-Day Plans (Beginner)'],
        stuck: 'We\'ll guide your first week.',
        ctaText: 'Talk to Charlie'
      }
    },
    {
      id: 'reset-return',
      title: 'Reset & Return',
      subline: 'Back after a break — ease in, rebuild rhythm.',
      microGuide: {
        bestMoves: 'Technique refresh; gradual volume; mobility primer.',
        howWeHelp: ['1:1 Personal Training', 'Progress Check-ins', 'Virtual Coaching'],
        stuck: 'We\'ll map a gentle restart.',
        ctaText: 'Book Free Consultation'
      }
    },
    {
      id: 'low-battery',
      title: 'Low Battery',
      subline: 'Busy, stressed, low on energy.',
      microGuide: {
        bestMoves: '10-minute options; walks; sleep hygiene; breathwork.',
        howWeHelp: ['Virtual Coaching (advice only)', 'Check-ins', 'Free 7-Day Plans (short sessions)'],
        stuck: 'Tiny steps are fine.',
        ctaText: 'We\'re here to help'
      }
    },
    {
      id: 'strong-foundations',
      title: 'Strong Foundations',
      subline: 'Ready to build strength and confidence.',
      microGuide: {
        bestMoves: 'Simple progressive plan; protein ~1.6 g per kg bodyweight; consistent sleep.',
        howWeHelp: ['1:1 Personal Training', 'Progress Check-ins', 'Expert Guidance (Blog)'],
        stuck: 'We\'ll structure your week.',
        ctaText: 'Book Free Consultation'
      }
    },
    {
      id: 'gentle-rebuild',
      title: 'Gentle Rebuild',
      subline: 'Postnatal, easing back, or low impact only.',
      microGuide: {
        bestMoves: 'GP clearance first; core/posture basics; gradual load.',
        howWeHelp: ['1:1 Personal Training', 'Virtual Form Checks', 'Check-ins'],
        stuck: 'Safety first.',
        ctaText: 'Talk to Charlie'
      }
    },
    {
      id: 'technique-performance',
      title: 'Technique & Performance',
      subline: 'Plateaued or chasing cleaner form.',
      microGuide: {
        bestMoves: 'Form video checks; micro-progressions; recovery focus.',
        howWeHelp: ['Virtual Coaching & Form Checks', '1:1 Personal Training', 'Expert Guidance'],
        stuck: 'We\'ll spot what to tweak.',
        ctaText: 'Book Free Consultation'
      }
    }
  ];

  const supportOptions = [
    '1:1 Personal Training',
    'Nutrition Advice (info-only)',
    'Virtual Coaching',
    'Progress Check-ins',
    'Free 7-Day Plans',
    'Expert Guidance'
  ];

  return (
    <section ref={sectionRef} id="ecosystem" className="py-20 px-4 relative overflow-hidden" aria-label="Wellbeing Matrix">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your <span className="text-purple-400 glow-text">Wellbeing Matrix</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Wherever you are right now — mentally, physically, emotionally — there's a path forward that works for you.
          </p>
        </div>

        {/* Background Canvas */}
        <canvas 
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
          style={{ 
            transform: prefersReducedMotion ? 'none' : `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0)` 
          }}
        />

        {/* Desktop/Tablet Grid */}
        <div className="hidden md:block max-w-5xl mx-auto mb-8 relative z-10">
          <div className="grid grid-cols-2 gap-8">
            {tiles.map((tile, index) => (
              <div key={tile.id} className="space-y-4">
                {/* Tile */}
                <button
                  onClick={() => handleTileClick(tile.id)}
                  onKeyDown={(e) => handleKeyDown(e, tile.id)}
                  className={`group relative w-full p-6 text-left bg-gradient-to-br from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-xl hover:border-purple-400/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-black ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  } ${
                    expandedTile && expandedTile !== tile.id ? 'opacity-80 scale-98' : ''
                  }`}
                  style={{ 
                    transitionDelay: isVisible ? `${90 + Math.random() * 50}ms` : '0ms',
                    transform: prefersReducedMotion ? 'none' : `${expandedTile && expandedTile !== tile.id ? 'scale(0.98)' : ''}`
                  }}
                  aria-expanded={expandedTile === tile.id}
                  aria-labelledby={`tile-${tile.id}-title`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 id={`tile-${tile.id}-title`} className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                        {tile.title}
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {tile.subline}
                      </p>
                    </div>
                    <div className="ml-4">
                      {expandedTile === tile.id ? (
                        <ChevronUp className="text-purple-400" size={20} />
                      ) : (
                        <ChevronDown className="text-purple-400" size={20} />
                      )}
                    </div>
                  </div>

                  {/* Ambient glow animation */}
                  <div 
                    className="absolute inset-0 rounded-xl border border-purple-500/20 pointer-events-none animate-pulse"
                    style={{ 
                      animationDuration: '4s',
                      animationDelay: `${index * 0.7}s`
                    }}
                  />
                </button>

                {/* Expanded Micro-guide */}
                {expandedTile === tile.id && (
                  <div 
                    className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-6 animate-fade-in"
                    aria-labelledby={`tile-${tile.id}-title`}
                  >
                    <div className="space-y-4">
                      {/* Best next moves */}
                      <div>
                        <h4 className="text-purple-400 font-semibold mb-2 text-sm">Best next moves</h4>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {tile.microGuide.bestMoves}
                        </p>
                      </div>

                      {/* How we help */}
                      <div>
                        <h4 className="text-purple-400 font-semibold mb-2 text-sm">How we help</h4>
                        <div className="flex flex-wrap gap-2">
                          {tile.microGuide.howWeHelp.map((item, idx) => (
                            <span
                              key={idx}
                              className="bg-purple-600/20 border border-purple-500/30 px-3 py-1 rounded-full text-purple-200 text-xs"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Stuck? */}
                      <div className="border-t border-purple-500/20 pt-4">
                        <h4 className="text-orange-400 font-semibold mb-2 text-sm">Stuck?</h4>
                        <p className="text-gray-300 text-sm mb-4">
                          {tile.microGuide.stuck}
                        </p>
                        
                        <button 
                          onClick={() => {
                            window.location.href = getConsultationHref(tile.id);
                          }}
                          className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button"
                        >
                          {tile.microGuide.ctaText}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-4 mb-8 relative z-10">
          {tiles.map((tile, index) => (
            <div
              key={tile.id}
              className={`bg-gradient-to-br from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-xl overflow-hidden transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => handleTileClick(tile.id)}
                className="w-full text-left p-4 hover:bg-purple-500/5 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-inset"
                aria-expanded={expandedTile === tile.id}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-1">
                      {tile.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {tile.subline}
                    </p>
                  </div>
                  <div className="ml-4">
                    {expandedTile === tile.id ? (
                      <ChevronUp className="text-purple-400" size={20} />
                    ) : (
                      <ChevronDown className="text-purple-400" size={20} />
                    )}
                  </div>
                </div>
              </button>

              {expandedTile === tile.id && (
                <div className="px-4 pb-4 border-t border-purple-500/20 animate-fade-in">
                  <div className="pt-4 space-y-4">
                    <div>
                      <h4 className="text-purple-400 font-semibold mb-2 text-sm">Best next moves</h4>
                      <p className="text-gray-300 text-sm">{tile.microGuide.bestMoves}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-purple-400 font-semibold mb-2 text-sm">How we help</h4>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {tile.microGuide.howWeHelp.map((item, idx) => (
                          <span
                            key={idx}
                            className="bg-purple-600/20 border border-purple-500/30 px-2 py-1 rounded-full text-purple-200 text-xs"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-orange-400 font-semibold mb-2 text-sm">Stuck?</h4>
                      <p className="text-gray-300 text-sm mb-3">{tile.microGuide.stuck}</p>
                      
                      <button 
                        onClick={() => {
                          window.location.href = getConsultationHref(tile.id);
                        }}
                        className="w-full bg-gradient-to-r from-purple-600 to-purple-400 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button"
                      >
                        {tile.microGuide.ctaText}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="text-center mb-8 relative z-10">
          <h3 className="text-lg font-semibold text-purple-300 mb-4">Support Options</h3>
          <ul className="flex flex-wrap justify-center gap-3" role="list" aria-label="Support options">
            {supportOptions.map((option, index) => (
              <li key={index}>
                <span className="bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full text-purple-200 text-sm">
                  {option}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pinned CTA Row */}
        <div className="text-center relative z-10">
          <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-gray-300 mb-6">
              No matter where you are today, there's a path forward that feels right for you. 
              Let's find it together.
            </p>
            
            <button 
              onClick={scrollToContact}
              className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button flex items-center justify-center gap-2 mx-auto"
            >
              <Calendar size={20} />
              Book Free Consultation
            </button>
          </div>
        </div>

        {/* Legal Footnote */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            General guidance only. <strong>Nutrition advice</strong> is information-only and non-clinical.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ValueHub;