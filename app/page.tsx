'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Mic2, ArrowRight, Calendar, Check, Play, Zap, BarChart3, MessageSquareQuote, Globe } from 'lucide-react';
import { Button } from '@/components/ui/core';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-6 md:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mic2 className="text-primary h-6 w-6" />
            <span className="text-xl font-bold text-primary tracking-tight">VoiceOS</span>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Documentation</Link>
              <Link href="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Pricing</Link>
            </nav>
            <Link href="/dashboard">
              <Button variant="outline" className="text-xs px-4 py-1.5 h-auto">Login</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-20 px-6 md:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background pointer-events-none"></div>
          
          <div className="relative z-10 max-w-[800px] mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-border bg-surface-container-low text-[10px] font-mono-label uppercase tracking-wider text-on-surface-variant"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              VoiceOS 2.0 is now live
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-primary mb-6 tracking-tighter leading-tight"
            >
              AI Voice Agents that sound like humans.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-on-surface-variant mb-10 max-w-[600px] mx-auto"
            >
              Automate your inbound and outbound calls with zero latency. Qualify leads, schedule appointments, and provide customer support 24/7 with a voice indistinguishable from reality.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/dashboard" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto px-8 py-3 flex items-center justify-center gap-2">
                  Get Started
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <Button variant="outline" className="w-full sm:w-auto px-8 py-3 flex items-center justify-center gap-2">
                Book Demo
                <Calendar size={16} />
              </Button>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, type: 'spring', damping: 20 }}
            className="relative z-0 mt-20 max-w-[1000px] mx-auto border border-border bg-surface-container-low rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="h-10 border-b border-border flex items-center px-4 gap-2 bg-surface-container/50">
              <div className="w-2.5 h-2.5 rounded-full bg-border"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-border"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-border"></div>
            </div>
            <div className="p-12 flex items-center justify-center bg-background min-h-[340px]">
              <div className="flex items-center gap-1.5 h-24">
                {[...Array(24)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 bg-primary/40 rounded-full"
                    animate={{ 
                      height: [
                        `${20 + (i % 7) * 4}%`, 
                        `${40 + (i % 5) * 8}%`, 
                        `${10 + (i % 3) * 6}%`
                      ] 
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 0.8 + (i % 4) * 0.2, 
                      delay: i * 0.05,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Social Proof */}
        <section className="py-16 border-y border-border bg-surface-container-lowest overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-8">
            <p className="font-mono-label text-[10px] text-on-surface-variant text-center mb-10 uppercase tracking-[0.3em]">
              Trusted by enterprise teams
            </p>
            <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-40 hover:opacity-80 transition-opacity">
              <span className="text-xl font-bold tracking-tighter">Nexus Labs</span>
              <span className="text-xl font-bold tracking-tighter">Vortex Inc</span>
              <span className="text-xl font-bold tracking-tighter">Apex Dynamics</span>
              <span className="text-xl font-bold tracking-tighter">Lumina Global</span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 px-6 md:px-8">
          <div className="max-w-[1440px] mx-auto">
            <div className="mb-20 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 tracking-tight">Engineered for performance.</h2>
              <p className="text-on-surface-variant text-lg max-w-[600px] mx-auto">Everything you need to deploy enterprise-grade voice agents at scale.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  title: 'Natural Conversations', 
                  desc: 'Advanced LLMs combined with ultra-low latency TTS create interactions that feel completely human.',
                  icon: Mic2
                },
                { 
                  title: 'Real-time Analytics', 
                  desc: 'Monitor call volume, sentiment analysis, and conversion rates instantly through our dashboard.',
                  icon: BarChart3
                },
                { 
                  title: 'Seamless Integration', 
                  desc: 'Connect directly to your CRM, calendar, and existing tech stack via our robust API.',
                  icon: Zap
                }
              ].map((feature, i) => (
                <motion.div 
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-xl border border-border bg-surface hover:bg-surface-container-low transition-all group"
                >
                  <div className="w-12 h-12 rounded bg-surface-container-highest flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-300 group-hover:text-background">
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">{feature.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 px-6 md:px-8 border-t border-border bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:32px_32px]">
          <div className="max-w-[800px] mx-auto text-center">
            <MessageSquareQuote size={48} className="text-on-surface-variant/20 mx-auto mb-8" />
            <h2 className="text-4xl font-bold text-primary mb-8 tracking-tighter">Ready to automate your voice operations?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto px-10 py-4 h-auto">Get Started Free</Button>
              </Link>
              <Button variant="outline" className="w-full sm:w-auto px-10 py-4 h-auto">Talk to Sales</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-16 px-6 md:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Mic2 className="text-on-surface-variant h-5 w-5" />
            <span className="text-lg font-bold text-on-surface-variant tracking-tight">VoiceOS</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[11px] font-mono-label uppercase tracking-widest text-on-surface-variant">
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-primary transition-colors">GitHub</Link>
          </div>
          <div className="text-[10px] font-mono-label text-on-surface-variant/50">
            © 2026 VoiceOS Inc. Distributed by Aura Logic infrastructure.
          </div>
        </div>
      </footer>
    </div>
  );
}
