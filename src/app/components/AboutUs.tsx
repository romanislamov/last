'use client';
import { useState } from 'react';
import { Mail, Users, Heart, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const AboutUs = () => {
  const [copied, setCopied] = useState(false);
  
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('cybermoon@cyber.moon');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="scroll-mt-12">
        {/* About Section */}
        <ScrollReveal direction="up" delay={50}>
          <div className="glass text-left mx-auto max-w-4xl rounded-xl p-8 md:p-10 border border-white/10 hover:border-white/20 transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-sky-400/10 border border-sky-400/20">
              <Users className="h-5 w-5 text-sky-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-wide">About Us</h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-gray-200 md:text-base">
            <p>
              At CyberMoon Games, we are a group of passionate gamers united by a shared vision to
              reclaim the heart of gaming. We create engaging, authentic experiences <span className="font-semibold text-white">by gamers, for
              gamers</span>.
            </p>
            <p>
              Built by a growing team of volunteers who love the craft, we&apos;re always seeking
              fresh ideas and collaborators who share our passion for creating memorable gaming experiences.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3">
                <Heart className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Player-First Design</h3>
                  <p className="text-sm text-gray-300">Every decision puts players at the center.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-sky-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Innovation</h3>
                  <p className="text-sm text-gray-300">Pushing boundaries with unique mechanics.</p>
                </div>
              </div>
            </div>
          </div>
          </div>
        </ScrollReveal>

        {/* Contact Section */}
        <ScrollReveal direction="up" delay={150}>
          <div className="glass mx-auto mt-6 max-w-4xl rounded-xl p-8 md:p-10 text-left border border-white/10 hover:border-white/20 transition-all duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-purple-400/10 border border-purple-400/20">
              <Mail className="h-5 w-5 text-purple-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-wide">Get In Touch</h2>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-gray-200 md:text-base">
            We&apos;re open to partnerships and proposals. Reach out and we&apos;ll respond quickly.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
            <span className="text-sm text-gray-300 font-medium">Email:</span>
            <button
              className="glass inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-sky-400 transition-all duration-200 hover:scale-105 active:scale-95"
              onClick={handleCopyEmail}
              aria-live="polite"
              type="button"
            >
              <Mail className="h-4 w-4" />
              <span>cybermoon@cyber.moon</span>
            </button>
            <span 
              className={`flex h-6 items-center text-xs font-medium transition-all duration-300 ${
                copied ? 'text-green-400 opacity-100' : 'text-gray-400 opacity-0'
              }`}
              aria-live="polite"
              aria-atomic="true"
            >
              {copied ? '✓ Copied to clipboard!' : ''}
            </span>
          </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default AboutUs;
