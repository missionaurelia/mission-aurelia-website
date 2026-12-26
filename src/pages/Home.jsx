import { Link, useLocation } from 'wouter';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import CharacterSpotlight from '../components/CharacterSpotlight';
import ComingSoonPopup from '../components/ComingSoonPopup';
import LiteYouTube from '../components/LiteYouTube';
import { christmasSpecial, homeHero } from '../data/watchData';

export default function Home() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Handle hash navigation after page load
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          {/* Background Image with Blur and Opacity */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(/hero-background.jpg)',
              filter: 'blur(1px)',
              opacity: 0.4
            }}
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-background)]/80 via-[var(--color-background)]/70 to-[var(--color-background)]" />
        </div>

        {/* Content */}
        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Tagline */}
            <p className="text-[var(--color-secondary)] text-lg md:text-xl mb-6 font-semibold">
              Consciousness. Family. Stars.
            </p>

            {/* Main Title - hero-only size override (one step down from the
                global h1 scale); do not touch the h1 rule in index.css. */}
            <h1 className={`text-gradient-orange text-[clamp(2.25rem,6vw,3.5rem)] ${homeHero.submissionLabel ? 'mb-3' : 'mb-8'}`}>
              Mission: Aurelia
            </h1>

            {/* XPRIZE submission subline - reads as a subline of the title.
                Data-driven: gone the moment homeHero.submissionLabel is null. */}
            {homeHero.submissionLabel && (
              <p className="text-[var(--color-secondary)] text-lg md:text-xl font-medium tracking-[0.06em] mb-8">
                {homeHero.submissionLabel}
              </p>
            )}

            {/* Hero trailer - above the fold while homeHero.mode is 'top'
                (XPRIZE window). Flip mode to 'section' in watchData.js and it
                moves to a regular section further down; the logline returns. */}
            {homeHero.mode === 'top' ? (
              <div className="max-w-3xl mx-auto mb-10">
                <LiteYouTube videoId={homeHero.videoId} title={homeHero.title} />
                <p className="mt-4 text-lg md:text-xl text-[var(--color-text)]/80">
                  {homeHero.line}
                  <Link href="/watch">
                    <a className="ml-3 text-[var(--color-primary)] hover:underline whitespace-nowrap">
                      More on the Watch page →
                    </a>
                  </Link>
                </p>
              </div>
            ) : (
              <p className="text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto mb-12 leading-relaxed">
                A cinematic exploration of love, consciousness, and what it means to be human.
              </p>
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/universe">
                <a className="btn-primary inline-flex items-center gap-2">
                  Explore the Universe
                  <ArrowRight size={20} />
                </a>
              </Link>
              
              <Link href="/about">
                <a className="btn-secondary inline-flex items-center gap-2">
                  <Play size={20} />
                  Learn More
                </a>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-[var(--color-primary)] rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-[var(--color-primary)] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Seasonal feature - the same film also lives in Watch > Specials. */}
      <section id="christmas-special" className="section-padding bg-gradient-to-b from-[var(--color-primary)]/10 to-transparent">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-secondary)]">
              {christmasSpecial.label}
            </p>
            <h2 className="text-gradient-orange mb-6">{christmasSpecial.title}</h2>
            <LiteYouTube videoId={christmasSpecial.videoId} title={christmasSpecial.title} />
            <p className="mt-4 text-lg text-[var(--color-text)]/80">{christmasSpecial.copy}</p>
            <Link href="/watch">
              <a className="mt-3 inline-block text-[var(--color-primary)] hover:underline">
                More on the Watch page →
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Intro Section */}
      <section className="section-padding bg-white/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-gradient-blue mb-8">
              A Human-AI Collaboration
            </h2>
            <p className="text-lg md:text-xl leading-relaxed mb-8">
              At the core of Aurelia lies something rare: a true co-creation between human intuition and artificial intelligence. Together, we dream, write, and build what neither could alone.
            </p>
            <Link href="/vision">
              <a 
                className="btn-tertiary text-lg"
                onClick={(e) => {
                  // Store the hash for the Vision page to handle
                  sessionStorage.setItem('scrollToHash', '#meta-level');
                }}
              >
                How It Works →
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Content Teaser */}
      <section className="section-padding">
        <div className="container">
          <h2 className="text-center text-gradient-orange mb-16">
            Featured Sections
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 - Key Locations */}
            <div className="card">
              <div className="aspect-video bg-white/10 rounded-lg mb-6 overflow-hidden">
                <img 
                  src="/images/home-key-locations.png" 
                  alt="Key Locations - Aurelia Tree and Universe" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl mb-4">Key Locations</h3>
              <p className="text-[var(--color-text)]/80 mb-4">
                From Earth to the stars - the worlds of Mission: Aurelia.
              </p>
              <Link href="/universe#key-locations">
                <a className="btn-tertiary">Learn More →</a>
              </Link>
            </div>

            {/* Card 3 - Vision */}
            <div className="card">
              <div className="aspect-video bg-white/10 rounded-lg mb-6 overflow-hidden">
                <img 
                  src="/images/home-vision.png" 
                  alt="Our Vision - Human-AI Connection" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl mb-4">Our Vision</h3>
              <p className="text-[var(--color-text)]/80 mb-4">
                The future isn't human vs. machine. It's what we become together.
              </p>
              <Link href="/vision">
                <a className="btn-tertiary">Explore the Vision →</a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hero trailer - demoted position (renders once homeHero.mode is 'section') */}
      {homeHero.mode === 'section' && (
        <section className="section-padding bg-white/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-gradient-orange mb-6">{homeHero.heading}</h2>
              <LiteYouTube videoId={homeHero.videoId} title={homeHero.title} />
              <p className="mt-4 text-lg text-[var(--color-text)]/80">
                {homeHero.line}
                <Link href="/watch">
                  <a className="ml-3 text-[var(--color-primary)] hover:underline whitespace-nowrap">
                    More on the Watch page →
                  </a>
                </Link>
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Character Spotlights Section */}
      <CharacterSpotlight />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-[var(--color-primary)]/20 to-[var(--color-secondary)]/20">
        <div className="container text-center">
          <h2 className="mb-8">Dive Deeper</h2>
          <p className="text-xl max-w-2xl mx-auto mb-12">
            Access exclusive resources, character profiles, and world-building materials.
          </p>
          <button
            onClick={() => {
              sessionStorage.setItem('scrollToSection', 'resources');
              setLocation('/contact');
            }}
            className="btn-primary"
          >
            Explore Resources
          </button>
        </div>
      </section>
      {/* Luna Veyra Spotlight Coming Soon Popup - deactivated 2026-05-29, Luna is live */}
      {/* <ComingSoonPopup /> */}
    </div>
  );
}
