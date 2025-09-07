"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Code, Cloud, Database, Star, Heart, Zap } from 'lucide-react';
import { useState } from 'react';

export const HeroSection = () => {
  const [draggedElement, setDraggedElement] = useState<string | null>(null);

  const handleDragStart = (elementId: string) => {
    setDraggedElement(elementId);
  };

  const handleDragEnd = () => {
    setDraggedElement(null);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0033FF] via-[#0066FF] to-[#0033FF] overflow-hidden">
      {/* Sketchy Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Hand-drawn doodle elements */}
        <div 
          className="absolute top-20 left-10 w-32 h-32 draggable doodle-decoration animate-float-sketchy"
          style={{ 
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/hand-drawn-sketchy-doodle-elements-colle-c1ce4027-20250907051216.jpg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            filter: 'brightness(0) invert(1)',
            opacity: 0.3
          }}
        ></div>
        
        {/* Sketchy tech doodles */}
        <div 
          className="absolute top-40 right-20 w-24 h-24 draggable doodle-decoration animate-bounce-sketchy"
          style={{ 
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/sketchy-tech-themed-doodles%3a-hand-draw-1d1b1ce0-20250907051246.jpg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            filter: 'brightness(0) invert(1)',
            opacity: 0.4
          }}
        ></div>

        {/* Playful floating shapes with sketchy borders */}
        <div className="absolute bottom-40 left-1/4 w-20 h-20 sketchy-card bg-[#00FF80] opacity-25 animate-wiggle"></div>
        <div className="absolute bottom-60 right-1/3 w-40 h-40 sketchy-card bg-gradient-to-r from-[#FF0080] to-[#00FFFF] opacity-15 animate-float-sketchy"></div>
        <div className="absolute top-1/2 left-1/2 w-60 h-60 sketchy-card bg-gradient-to-r from-[#00FFFF]/10 to-[#FF0080]/10 animate-bounce-sketchy"></div>
        
        {/* Interactive draggable tech icons */}
        <div 
          className="absolute top-32 left-1/3 opacity-30 draggable animate-wiggle cursor-grab"
          draggable
          onDragStart={() => handleDragStart('code-icon')}
          onDragEnd={handleDragEnd}
        >
          <Code className="w-12 h-12 text-[#00FFFF] drop-shadow-lg" />
        </div>
        <div 
          className="absolute bottom-32 right-1/4 opacity-30 draggable animate-bounce-sketchy cursor-grab"
          draggable
          onDragStart={() => handleDragStart('cloud-icon')}
          onDragEnd={handleDragEnd}
        >
          <Cloud className="w-12 h-12 text-[#FF0080] drop-shadow-lg" />
        </div>
        <div 
          className="absolute top-1/3 right-12 opacity-30 draggable animate-float-sketchy cursor-grab"
          draggable
          onDragStart={() => handleDragStart('database-icon')}
          onDragEnd={handleDragEnd}
        >
          <Database className="w-12 h-12 text-[#00FF80] drop-shadow-lg" />
        </div>

        {/* Scattered fun elements */}
        <Star className="absolute top-24 right-32 w-6 h-6 text-[#00FF80] opacity-40 animate-wiggle" />
        <Heart className="absolute bottom-24 left-20 w-8 h-8 text-[#FF0080] opacity-50 animate-bounce-sketchy" />
        <Zap className="absolute top-2/3 left-12 w-7 h-7 text-[#00FFFF] opacity-40 animate-float-sketchy" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Sketchy Status Badge */}
          <Badge className="sketchy-button bg-[#00FF80] text-white px-6 py-3 text-base font-medium mb-8 animate-bounce-sketchy border-2 border-white/30">
            <div className="w-2 h-2 bg-white rounded-full mr-3 animate-ping"></div>
            Open to Internships & Freelance Projects ✨
          </Badge>

          {/* Main Heading with sketchy style */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight sketchy-text">
            I'm{' '}
            <span className="text-[#00FFFF] inline-block animate-wiggle">Sayed</span>
            <br />
            <span className="text-[#FF0080] inline-block animate-bounce-sketchy">Web Developer</span> &{' '}
            <span className="text-[#00FF80] inline-block animate-float-sketchy">Cloud Enthusiast</span>
          </h1>

          {/* Subtitle with hand-drawn character */}
          <div className="relative mb-8">
            <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-4xl mx-auto leading-relaxed">
              BSc IT student passionate about creating innovative digital solutions. 
              Building websites as a hobby since high school! 🎨
            </p>
            {/* Add sketchy character */}
            <div 
              className="absolute -right-4 top-0 w-16 h-16 animate-wiggle opacity-60"
              style={{ 
                backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/hand-drawn-sketchy-character-illustratio-f1aec6c2-20250907051235.jpg)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                filter: 'brightness(0) invert(1)'
              }}
            ></div>
          </div>

          {/* Location & Status with sketchy borders */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="sketchy-card flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 hover:bg-white/20 transition-all duration-300">
              <MapPin className="w-5 h-5 text-[#00FFFF] animate-bounce-sketchy" />
              <span className="text-white font-medium">Mumbra, Thane, India 🇮🇳</span>
            </div>
            <div className="sketchy-card flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 hover:bg-white/20 transition-all duration-300">
              <Code className="w-5 h-5 text-[#FF0080] animate-wiggle" />
              <span className="text-white font-medium">Available Worldwide 🌍</span>
            </div>
            <div className="sketchy-card flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 hover:bg-white/20 transition-all duration-300">
              <Cloud className="w-5 h-5 text-[#00FF80] animate-float-sketchy" />
              <span className="text-white font-medium">Azure Certified ☁️</span>
            </div>
          </div>

          {/* Sketchy CTAs with fun hover effects */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="sketchy-button bg-[#FF0080] hover:bg-[#FF0080]/90 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-white/20"
            >
              <Mail className="w-5 h-5 mr-2 animate-bounce-sketchy" />
              Get In Touch 💌
              <ArrowRight className="w-5 h-5 ml-2 animate-wiggle" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="sketchy-button bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white hover:text-[#0033FF] px-8 py-4 text-lg font-medium transition-all duration-300"
            >
              <Download className="w-5 h-5 mr-2 animate-float-sketchy" />
              Download Resume 📄
            </Button>
          </div>

          {/* Quick Links with sketchy hover effects */}
          <div className="flex justify-center gap-6">
            <a 
              href="https://linkedin.com/in/sayed-sadiq45" 
              target="_blank" 
              rel="noopener noreferrer"
              className="sketchy-button w-12 h-12 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#0077B5] transition-all duration-300 transform hover:scale-110 border border-white/20"
            >
              <Linkedin className="w-6 h-6 animate-wiggle" />
            </a>
            <a 
              href="https://sayedsadiq45.github.io/portfolio" 
              target="_blank" 
              rel="noopener noreferrer"
              className="sketchy-button w-12 h-12 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#333333] transition-all duration-300 transform hover:scale-110 border border-white/20"
            >
              <Github className="w-6 h-6 animate-bounce-sketchy" />
            </a>
            <a 
              href="mailto:sayedmohdsadiq.786@gmail.com"
              className="sketchy-button w-12 h-12 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#00FF80] transition-all duration-300 transform hover:scale-110 border border-white/20"
            >
              <Mail className="w-6 h-6 animate-float-sketchy" />
            </a>
          </div>

          {/* Sketchy scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-sketchy">
            <div className="sketchy-border w-8 h-12 border-2 border-white/50 flex justify-center bg-white/5 backdrop-blur-sm">
              <div className="w-1 h-3 bg-white/50 rounded-full mt-3 animate-wiggle"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Fun corner decorations */}
      <div className="absolute top-4 left-4 text-white/20 text-6xl font-bold sketchy-text animate-wiggle">✨</div>
      <div className="absolute top-4 right-4 text-white/20 text-6xl font-bold sketchy-text animate-float-sketchy">🎨</div>
      <div className="absolute bottom-4 left-4 text-white/20 text-6xl font-bold sketchy-text animate-bounce-sketchy">🚀</div>
      <div className="absolute bottom-4 right-4 text-white/20 text-6xl font-bold sketchy-text animate-wiggle">💻</div>
    </section>
  );
};