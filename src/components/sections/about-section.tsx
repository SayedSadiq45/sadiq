"use client";

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Code, Users, Lightbulb, Target, Clock, BookOpen, Award, Coffee, Gamepad2, Music, Camera } from 'lucide-react';
import { useState } from 'react';

export const AboutSection = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleCardHover = (cardId: string) => {
    setHoveredCard(cardId);
  };

  const handleCardLeave = () => {
    setHoveredCard(null);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Sketchy background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-10 right-10 w-20 h-20 opacity-10 animate-float-sketchy"
          style={{ 
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/hand-drawn-sketchy-doodle-elements-colle-c1ce4027-20250907051216.jpg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
        
        <div className="absolute bottom-20 left-20 text-6xl opacity-5 animate-wiggle">📚</div>
        <div className="absolute top-1/3 right-20 text-4xl opacity-10 animate-bounce-sketchy">💡</div>
        <div className="absolute bottom-1/3 left-10 text-5xl opacity-5 animate-float-sketchy">🎯</div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header with sketchy style */}
          <div className="text-center mb-16">
            <Badge className="sketchy-button bg-[#0033FF] text-white px-4 py-2 text-sm font-medium mb-4 border border-[#0033FF]/30">
              About Me 👋
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-[#333333] mb-6 sketchy-text">
              Passionate About{" "}
              <span className="text-[#FF0080] inline-block animate-wiggle">Innovation</span> &{" "}
              <span className="text-[#00FFFF] inline-block animate-bounce-sketchy">Technology</span> ✨
            </h2>
            <p className="text-xl text-[#333333]/70 max-w-3xl mx-auto">
              A motivated BSc IT student with a strong foundation in web development and cloud computing, 
              eager to contribute to innovative digital solutions and tackle real-world technical challenges! 🚀
            </p>
          </div>

          {/* Main Content Grid with sketchy cards */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Personal Story */}
            <div className="sketchy-card bg-gradient-to-br from-[#FF0080]/5 to-[#00FFFF]/5 p-8 relative">
              <div className="absolute top-4 right-4 text-2xl animate-wiggle">🎨</div>
              <h3 className="text-2xl font-bold text-[#333333] mb-6 sketchy-text flex items-center gap-2">
                My Journey 
                <Coffee className="w-6 h-6 text-[#FF0080] animate-bounce-sketchy" />
              </h3>
              <div className="space-y-4 text-[#333333]/80 leading-relaxed">
                <p className="bg-white/50 p-4 sketchy-border border-[#FF0080]/30">
                  <strong>🎯 Fun fact:</strong> I started building websites as a hobby in high school, fascinated by how a few lines of code could create something beautiful and functional that people around the world could interact with!
                </p>
                <p>
                  Currently pursuing my BSc IT at M.S. College, Thane (expected graduation: 2028), I'm on a mission to bridge the gap 
                  between innovative ideas and practical digital solutions. My journey began with curiosity about how websites work, 
                  which led me to master HTML, CSS, and JavaScript. 💻
                </p>
                <p>
                  What sets me apart is my combination of technical expertise and strong soft skills. 
                  I believe that great technology solutions require not just coding skills, but also 
                  effective communication, attention to detail, and collaborative problem-solving. 🤝
                </p>
                <p className="bg-[#00FF80]/10 p-4 sketchy-border border-[#00FF80]/50">
                  <strong>🌟 Currently:</strong> I'm actively seeking opportunities to apply my technical skills in a professional 
                  environment while continuing to grow as a developer and contribute to meaningful projects.
                </p>
              </div>
            </div>

            {/* Key Highlights - More structured with bullet points */}
            <div className="sketchy-card bg-gradient-to-br from-[#0033FF]/5 to-[#00FF80]/5 p-8 relative">
              <div className="absolute top-4 right-4 text-2xl animate-float-sketchy">⚡</div>
              <h3 className="text-2xl font-bold text-[#333333] mb-6 sketchy-text flex items-center gap-2">
                Key Highlights
                <Target className="w-6 h-6 text-[#0033FF] animate-wiggle" />
              </h3>
              
              {/* Technical Skills */}
              <div className="mb-6">
                <h4 className="font-semibold text-[#333333] mb-3 flex items-center gap-2 sketchy-text">
                  <Code className="w-5 h-5 text-[#FF0080] animate-bounce-sketchy" />
                  Technical Skills 💻
                </h4>
                <ul className="space-y-2 ml-7">
                  <li className="text-[#333333]/80 bg-white/60 p-2 sketchy-border border-[#FF0080]/20">• <strong>Advanced:</strong> HTML5, CSS3, JavaScript (ES6+) 🚀</li>
                  <li className="text-[#333333]/80 bg-white/60 p-2 sketchy-border border-[#0033FF]/20">• <strong>Intermediate:</strong> Microsoft Azure, Git & GitHub, Excel ☁️</li>
                  <li className="text-[#333333]/80 bg-white/60 p-2 sketchy-border border-[#00FFFF]/20">• <strong>Learning:</strong> React, Node.js, Python 📚</li>
                </ul>
              </div>

              {/* Soft Skills */}
              <div className="mb-6">
                <h4 className="font-semibold text-[#333333] mb-3 flex items-center gap-2 sketchy-text">
                  <Users className="w-5 h-5 text-[#00FFFF] animate-wiggle" />
                  Soft Skills 🤝
                </h4>
                <ul className="space-y-2 ml-7">
                  <li className="text-[#333333]/80 flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#FF0080] sketchy-card animate-bounce-sketchy"></div>
                    Team collaboration & communication
                  </li>
                  <li className="text-[#333333]/80 flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] sketchy-card animate-wiggle"></div>
                    Problem-solving & analytical thinking
                  </li>
                  <li className="text-[#333333]/80 flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FF80] sketchy-card animate-float-sketchy"></div>
                    Time management & attention to detail
                  </li>
                  <li className="text-[#333333]/80 flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#0033FF] sketchy-card animate-bounce-sketchy"></div>
                    Digital literacy & adaptability
                  </li>
                </ul>
              </div>

              {/* What I Can Help With */}
              <div>
                <h4 className="font-semibold text-[#333333] mb-3 flex items-center gap-2 sketchy-text">
                  <Target className="w-5 h-5 text-[#00FF80] animate-float-sketchy" />
                  What I Can Help With 🎯
                </h4>
                <ul className="space-y-2 ml-7">
                  <li className="text-[#333333]/80">🌐 Responsive web development & UI/UX</li>
                  <li className="text-[#333333]/80">☁️ Cloud solutions using Microsoft Azure</li>
                  <li className="text-[#333333]/80">📊 Data visualization & dashboard creation</li>
                  <li className="text-[#333333]/80">🔄 Version control & collaborative development</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Stats Grid with sketchy animations */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <Card 
              className="sketchy-card text-center p-6 border-2 border-[#0033FF]/10 hover:border-[#0033FF]/30 transition-all duration-300"
              onMouseEnter={() => handleCardHover('certifications')}
              onMouseLeave={handleCardLeave}
            >
              <CardContent className="p-0">
                <div className={`w-12 h-12 sketchy-button bg-[#0033FF] flex items-center justify-center mx-auto mb-4 ${hoveredCard === 'certifications' ? 'animate-wiggle' : ''}`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#333333] mb-2 sketchy-text">7+</h3>
                <p className="text-[#333333]/70 text-sm">Certifications 📜</p>
                <p className="text-[#333333]/50 text-xs mt-1">Azure, JavaScript, Git</p>
              </CardContent>
            </Card>

            <Card 
              className="sketchy-card text-center p-6 border-2 border-[#FF0080]/10 hover:border-[#FF0080]/30 transition-all duration-300"
              onMouseEnter={() => handleCardHover('projects')}
              onMouseLeave={handleCardLeave}
            >
              <CardContent className="p-0">
                <div className={`w-12 h-12 sketchy-button bg-[#FF0080] flex items-center justify-center mx-auto mb-4 ${hoveredCard === 'projects' ? 'animate-bounce-sketchy' : ''}`}>
                  <Code className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#333333] mb-2 sketchy-text">2+</h3>
                <p className="text-[#333333]/70 text-sm">Active Projects 🚧</p>
                <p className="text-[#333333]/50 text-xs mt-1">Portfolio site & E-commerce dashboard</p>
              </CardContent>
            </Card>

            <Card 
              className="sketchy-card text-center p-6 border-2 border-[#00FFFF]/10 hover:border-[#00FFFF]/30 transition-all duration-300"
              onMouseEnter={() => handleCardHover('typing')}
              onMouseLeave={handleCardLeave}
            >
              <CardContent className="p-0">
                <div className={`w-12 h-12 sketchy-button bg-[#00FFFF] flex items-center justify-center mx-auto mb-4 ${hoveredCard === 'typing' ? 'animate-float-sketchy' : ''}`}>
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#333333] mb-2 sketchy-text">45+</h3>
                <p className="text-[#333333]/70 text-sm">WPM Typing ⌨️</p>
                <p className="text-[#333333]/50 text-xs mt-1">Fast & accurate coding</p>
              </CardContent>
            </Card>

            <Card 
              className="sketchy-card text-center p-6 border-2 border-[#00FF80]/10 hover:border-[#00FF80]/30 transition-all duration-300"
              onMouseEnter={() => handleCardHover('graduation')}
              onMouseLeave={handleCardLeave}
            >
              <CardContent className="p-0">
                <div className={`w-12 h-12 sketchy-button bg-[#00FF80] flex items-center justify-center mx-auto mb-4 ${hoveredCard === 'graduation' ? 'animate-wiggle' : ''}`}>
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#333333] mb-2 sketchy-text">2028</h3>
                <p className="text-[#333333]/70 text-sm">Expected Graduation 🎓</p>
                <p className="text-[#333333]/50 text-xs mt-1">BSc IT, M.S. College</p>
              </CardContent>
            </Card>
          </div>

          {/* Core Values with sketchy style */}
          <div className="sketchy-card bg-gradient-to-r from-[#0033FF]/5 to-[#FF0080]/5 p-8 md:p-12 relative">
            {/* Decorative elements */}
            <div className="absolute top-4 left-4 text-3xl animate-wiggle">🌟</div>
            <div className="absolute top-4 right-4 text-3xl animate-bounce-sketchy">🎯</div>
            <div className="absolute bottom-4 left-4 text-3xl animate-float-sketchy">💡</div>
            <div className="absolute bottom-4 right-4 text-3xl animate-wiggle">🤝</div>

            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-[#333333] mb-4 sketchy-text">My Core Values ✨</h3>
              <p className="text-[#333333]/70 max-w-2xl mx-auto">
                These principles guide my approach to development, learning, and collaboration 🚀
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center sketchy-card bg-white/50 p-6 hover:bg-white/80 transition-all duration-300">
                <div className="w-16 h-16 sketchy-button bg-[#0033FF] flex items-center justify-center mx-auto mb-4 animate-bounce-sketchy">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-[#333333] mb-3 sketchy-text">Innovation 💡</h4>
                <p className="text-[#333333]/70">
                  Always seeking creative solutions and staying current with emerging technologies
                </p>
              </div>
              
              <div className="text-center sketchy-card bg-white/50 p-6 hover:bg-white/80 transition-all duration-300">
                <div className="w-16 h-16 sketchy-button bg-[#FF0080] flex items-center justify-center mx-auto mb-4 animate-wiggle">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-[#333333] mb-3 sketchy-text">Collaboration 🤝</h4>
                <p className="text-[#333333]/70">
                  Believing in the power of teamwork and effective communication
                </p>
              </div>
              
              <div className="text-center sketchy-card bg-white/50 p-6 hover:bg-white/80 transition-all duration-300">
                <div className="w-16 h-16 sketchy-button bg-[#00FFFF] flex items-center justify-center mx-auto mb-4 animate-float-sketchy">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-[#333333] mb-3 sketchy-text">Excellence 🎯</h4>
                <p className="text-[#333333]/70">
                  Committed to attention to detail and continuous learning
                </p>
              </div>
            </div>

            {/* Fun personal interests */}
            <div className="mt-12 pt-8 border-t-2 border-dashed border-[#333333]/20">
              <h4 className="text-xl font-bold text-[#333333] mb-6 sketchy-text text-center">
                When I'm Not Coding... 🎮
              </h4>
              <div className="flex justify-center gap-6 flex-wrap">
                <div className="flex items-center gap-2 sketchy-card bg-white/60 px-4 py-2 border border-[#FF0080]/30">
                  <Gamepad2 className="w-5 h-5 text-[#FF0080] animate-bounce-sketchy" />
                  <span className="text-[#333333] font-medium">Gaming</span>
                </div>
                <div className="flex items-center gap-2 sketchy-card bg-white/60 px-4 py-2 border border-[#00FFFF]/30">
                  <Music className="w-5 h-5 text-[#00FFFF] animate-wiggle" />
                  <span className="text-[#333333] font-medium">Music</span>
                </div>
                <div className="flex items-center gap-2 sketchy-card bg-white/60 px-4 py-2 border border-[#00FF80]/30">
                  <Camera className="w-5 h-5 text-[#00FF80] animate-float-sketchy" />
                  <span className="text-[#333333] font-medium">Photography</span>
                </div>
                <div className="flex items-center gap-2 sketchy-card bg-white/60 px-4 py-2 border border-[#0033FF]/30">
                  <BookOpen className="w-5 h-5 text-[#0033FF] animate-bounce-sketchy" />
                  <span className="text-[#333333] font-medium">Reading Tech Blogs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};