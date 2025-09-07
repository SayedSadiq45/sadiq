"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Heart, Code, Coffee, Zap, Star, Sparkles } from 'lucide-react';
import { useState } from 'react';

export const FooterSection = () => {
  const currentYear = new Date().getFullYear();
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);
  const [draggedElement, setDraggedElement] = useState<string | null>(null);

  const quickLinks = [
    { name: 'About', href: '#about', emoji: '👋' },
    { name: 'Skills', href: '#services', emoji: '💪' },
    { name: 'Projects', href: '#case-studies', emoji: '🚀' },
    { name: 'Certifications', href: '#testimonials', emoji: '🏆' },
    { name: 'Contact', href: '#contact', emoji: '💌' }
  ];

  const skills = [
    'HTML5 🏗️', 'CSS3 🎨', 'JavaScript ⚡', 'Microsoft Azure ☁️', 'Git & GitHub 🔄', 'Responsive Design 📱'
  ];

  return (
    <footer className="bg-gradient-to-br from-[#0033FF] via-[#0066FF] to-[#0033FF] text-white relative overflow-hidden">
      {/* Sketchy Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-12 right-16 w-20 h-20 opacity-10 animate-float-sketchy"
          style={{ 
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/hand-drawn-sketchy-doodle-elements-colle-c1ce4027-20250907051216.jpg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            filter: 'brightness(0) invert(1)'
          }}
        ></div>
        
        <div className="absolute top-20 left-20 w-16 h-16 sketchy-card bg-[#FF0080] opacity-10 animate-wiggle"></div>
        <div className="absolute bottom-20 right-20 w-12 h-12 sketchy-card bg-[#00FFFF] opacity-15 animate-bounce-sketchy"></div>
        <div className="absolute bottom-10 left-1/3 w-8 h-8 sketchy-card bg-[#00FF80] opacity-10 animate-float-sketchy"></div>
        
        {/* Interactive draggable elements */}
        <Star 
          className="absolute top-24 left-1/4 w-6 h-6 text-[#FFD700] opacity-30 draggable animate-wiggle cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('star-footer')}
          onDragEnd={() => setDraggedElement(null)}
        />
        <Sparkles 
          className="absolute bottom-32 right-1/3 w-8 h-8 text-[#FF0080] opacity-40 draggable animate-bounce-sketchy cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('sparkles-footer')}
          onDragEnd={() => setDraggedElement(null)}
        />

        {/* Corner decorations */}
        <div className="absolute top-4 left-4 text-3xl animate-wiggle opacity-20">🌟</div>
        <div className="absolute top-4 right-4 text-3xl animate-bounce-sketchy opacity-20">✨</div>
        <div className="absolute bottom-4 left-4 text-3xl animate-float-sketchy opacity-20">💻</div>
        <div className="absolute bottom-4 right-4 text-3xl animate-wiggle opacity-20">🚀</div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* Personal Branding with sketchy style */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-3xl font-bold mb-2 sketchy-text flex items-center gap-2">
                <span className="text-[#00FFFF] inline-block animate-wiggle">Sayed</span> Sadiq
                <Coffee className="w-6 h-6 text-[#FF0080] animate-bounce-sketchy" />
              </h3>
              <Badge className="sketchy-button bg-[#FF0080] text-white px-3 py-1 text-sm border border-[#FF0080]/30">
                <Code className="w-3 h-3 mr-1 animate-wiggle" />
                Web Developer 👨‍💻
              </Badge>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              BSc IT student passionate about creating innovative digital solutions! 
              Specializing in web development, cloud computing, and modern technologies. ✨
            </p>
            <div className="flex gap-4">
              <a 
                href="https://linkedin.com/in/sayed-sadiq45"
                target="_blank"
                rel="noopener noreferrer"
                className="sketchy-button w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-[#0077B5] transition-all duration-300 transform hover:scale-110 border border-white/20"
                onMouseEnter={() => setHoveredElement('linkedin-footer')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <Linkedin className={`w-5 h-5 ${hoveredElement === 'linkedin-footer' ? 'animate-wiggle' : ''}`} />
              </a>
              <a 
                href="https://sayedsadiq45.github.io/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="sketchy-button w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-[#333333] transition-all duration-300 transform hover:scale-110 border border-white/20"
                onMouseEnter={() => setHoveredElement('github-footer')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <Github className={`w-5 h-5 ${hoveredElement === 'github-footer' ? 'animate-bounce-sketchy' : ''}`} />
              </a>
              <a 
                href="mailto:sayedmohdsadiq.786@gmail.com"
                className="sketchy-button w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-[#FF0080] transition-all duration-300 transform hover:scale-110 border border-white/20"
                onMouseEnter={() => setHoveredElement('email-footer')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <Mail className={`w-5 h-5 ${hoveredElement === 'email-footer' ? 'animate-float-sketchy' : ''}`} />
              </a>
            </div>
          </div>

          {/* Quick Navigation with sketchy hover effects */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white sketchy-text flex items-center gap-2">
              Quick Links 
              <Zap className="w-5 h-5 text-[#00FF80] animate-bounce-sketchy" />
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-white/80 hover:text-[#00FFFF] transition-colors duration-300 flex items-center gap-2 group sketchy-text"
                    onMouseEnter={() => setHoveredElement(`link-${index}`)}
                    onMouseLeave={() => setHoveredElement(null)}
                  >
                    <span className={`w-1 h-1 bg-[#FF0080] sketchy-card group-hover:bg-[#00FFFF] transition-colors duration-300 ${hoveredElement === `link-${index}` ? 'animate-bounce-sketchy' : ''}`}></span>
                    {link.name} {link.emoji}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Skills with sketchy badges */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white sketchy-text flex items-center gap-2">
              Technical Skills 
              <Code className="w-5 h-5 text-[#00FFFF] animate-wiggle" />
            </h4>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span 
                  key={index}
                  className="sketchy-button px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-sm hover:bg-white/20 transition-colors duration-300 border border-white/20 cursor-pointer"
                  onMouseEnter={() => setHoveredElement(`skill-${index}`)}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <span className={hoveredElement === `skill-${index}` ? 'animate-wiggle inline-block' : ''}>
                    {skill}
                  </span>
                </span>
              ))}
            </div>
            <div className="mt-6">
              <Badge className="sketchy-button bg-[#00FF80] text-white px-3 py-1 text-sm mb-2 border border-[#00FF80]/30">
                <Zap className="w-3 h-3 mr-1 animate-bounce-sketchy" />
                Currently Learning 📚
              </Badge>
              <p className="text-white/80 text-sm">
                Advanced React, Next.js, Cloud Architecture, and Data Science! 🚀
              </p>
            </div>
          </div>

          {/* Contact Information with sketchy styling */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white sketchy-text flex items-center gap-2">
              Get In Touch 
              <Heart className="w-5 h-5 text-[#FF0080] animate-float-sketchy" />
            </h4>
            <div className="space-y-4">
              <div 
                className="flex items-start gap-3 cursor-pointer"
                onMouseEnter={() => setHoveredElement('location-footer')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <MapPin className={`w-5 h-5 text-[#00FFFF] mt-1 flex-shrink-0 ${hoveredElement === 'location-footer' ? 'animate-wiggle' : ''}`} />
                <div>
                  <p className="text-white font-medium">Location 📍</p>
                  <p className="text-white/80 text-sm">Mumbra, Thane, India 🇮🇳</p>
                </div>
              </div>
              <div 
                className="flex items-start gap-3 cursor-pointer"
                onMouseEnter={() => setHoveredElement('email-info-footer')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <Mail className={`w-5 h-5 text-[#FF0080] mt-1 flex-shrink-0 ${hoveredElement === 'email-info-footer' ? 'animate-bounce-sketchy' : ''}`} />
                <div>
                  <p className="text-white font-medium">Email 📧</p>
                  <a 
                    href="mailto:sayedmohdsadiq.786@gmail.com"
                    className="text-white/80 text-sm hover:text-[#00FFFF] transition-colors duration-300"
                  >
                    sayedmohdsadiq.786@gmail.com
                  </a>
                </div>
              </div>
              <div 
                className="flex items-start gap-3 cursor-pointer"
                onMouseEnter={() => setHoveredElement('phone-footer')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <Phone className={`w-5 h-5 text-[#00FF80] mt-1 flex-shrink-0 ${hoveredElement === 'phone-footer' ? 'animate-float-sketchy' : ''}`} />
                <div>
                  <p className="text-white font-medium">Phone 📱</p>
                  <p className="text-white/80 text-sm">+91 XXXXXXXXXX</p>
                </div>
              </div>
            </div>

            <Button 
              className="w-full mt-6 sketchy-button bg-[#FF0080] hover:bg-[#FF0080]/90 text-white transition-all duration-300 transform hover:scale-105 border border-[#FF0080]/30"
              asChild
            >
              <a href="#contact">
                <ExternalLink className="w-4 h-4 mr-2 animate-bounce-sketchy" />
                Let's Work Together! 🤝
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom Section with sketchy styling */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-white/80 text-sm mb-2 sketchy-text">
                © {currentYear} Sayed Mohammed Sadiq. All rights reserved. ✨
              </p>
              <p className="text-white/60 text-xs flex items-center justify-center md:justify-start gap-2 sketchy-text">
                Made with <Heart className="w-3 h-3 text-[#FF0080] animate-bounce-sketchy" /> and <Coffee className="w-3 h-3 text-[#00FF80] animate-wiggle" /> 
                <span className="mx-1">•</span> 
                Designed & Developed by me! 🎨
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <Badge 
                className="sketchy-button bg-white/10 text-white px-3 py-1 text-xs border border-white/20"
                onMouseEnter={() => setHoveredElement('availability-badge')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <div className={`w-2 h-2 bg-[#00FF80] sketchy-card mr-2 ${hoveredElement === 'availability-badge' ? 'animate-bounce-sketchy' : 'animate-ping'}`}></div>
                Available for Work 💼
              </Badge>
              <div className="text-white/60 text-xs sketchy-text">
                Typing Speed: 45+ WPM ⚡
              </div>
            </div>
          </div>
        </div>

        {/* Fun Personal Touch with sketchy decorations */}
        <div className="text-center mt-8 p-4 sketchy-card bg-white/5 backdrop-blur-sm border border-white/10 relative">
          {/* Fun decorations around the personal touch */}
          <div className="absolute -top-2 left-4 text-lg animate-wiggle opacity-60">🎓</div>
          <div className="absolute -top-2 right-4 text-lg animate-bounce-sketchy opacity-60">⭐</div>
          <div className="absolute -bottom-2 left-1/3 text-lg animate-float-sketchy opacity-60">💻</div>
          <div className="absolute -bottom-2 right-1/3 text-lg animate-wiggle opacity-60">☁️</div>
          
          <p className="text-white/80 text-sm sketchy-text">
            🎓 Currently pursuing BSc IT • 🌟 Azure Certified • 💻 Passionate about clean code
          </p>
          <p className="text-white/60 text-xs mt-2 sketchy-text">
            "Motivated to contribute to innovative digital solutions and tackle real-world technical challenges!" 🚀
          </p>
          
          {/* Fun skill progression indicators */}
          <div className="flex justify-center gap-4 mt-4">
            <div className="flex items-center gap-1">
              <span className="text-xs text-white/60">JavaScript</span>
              <div className="flex gap-1">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className={`w-2 h-2 sketchy-card ${i <= 4 ? 'bg-[#00FF80]' : 'bg-white/20'} animate-bounce-sketchy`} style={{animationDelay: `${i * 0.1}s`}}></div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-white/60">Azure</span>
              <div className="flex gap-1">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className={`w-2 h-2 sketchy-card ${i <= 3 ? 'bg-[#00FFFF]' : 'bg-white/20'} animate-wiggle`} style={{animationDelay: `${i * 0.15}s`}}></div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-white/60">React</span>
              <div className="flex gap-1">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className={`w-2 h-2 sketchy-card ${i <= 2 ? 'bg-[#FF0080]' : 'bg-white/20'} animate-float-sketchy`} style={{animationDelay: `${i * 0.2}s`}}></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Final fun message */}
        <div className="text-center mt-6">
          <p className="text-white/40 text-xs sketchy-text animate-bounce-sketchy">
            Thanks for scrolling all the way down! You're awesome! 🌟✨🚀
          </p>
        </div>
      </div>
    </footer>
  );
};