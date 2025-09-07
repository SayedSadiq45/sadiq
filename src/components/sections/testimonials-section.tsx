"use client";

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Calendar, ExternalLink, BookOpen, Code, Cloud, TrendingUp, GraduationCap, Star, Zap, Trophy, Coffee, Sparkles } from 'lucide-react';
import { useState } from 'react';

export const TestimonialsSection = () => {
  const [hoveredCert, setHoveredCert] = useState<string | null>(null);
  const [draggedElement, setDraggedElement] = useState<string | null>(null);

  const certifications = [
    {
      title: "Microsoft Azure Fundamentals (AZ-900)",
      issuer: "Microsoft", 
      date: "Aug 2024",
      category: "Cloud Computing",
      description: "Comprehensive understanding of Azure cloud services, architecture, and fundamental concepts ☁️",
      icon: Cloud,
      color: "from-[#0078D4] to-[#005A9F]",
      badge: "Cloud Certified",
      emoji: "☁️"
    },
    {
      title: "Git & GitHub Mastery",
      issuer: "Coursera",
      date: "Apr 2024", 
      category: "Version Control",
      description: "Advanced proficiency in Git version control and collaborative development workflows 🔄",
      icon: Code,
      color: "from-[#F1502F] to-[#D73A26]",
      badge: "Development",
      emoji: "🔄"
    },
    {
      title: "Red Bull On-Premise Sales Virtual Experience",
      issuer: "Red Bull",
      date: "Aug 2025",
      category: "Business Experience", 
      description: "Practical experience in sales strategy, customer engagement, and business development 📈",
      icon: TrendingUp,
      color: "from-[#DC143C] to-[#B71C1C]",
      badge: "Business Skills",
      emoji: "🚀"
    },
    {
      title: "OpenWeaver JavaScript Programming",
      issuer: "OpenWeaver",
      date: "Jul 2023",
      category: "Programming",
      description: "Advanced JavaScript programming concepts, ES6+ features, and modern development practices ⚡",
      icon: Code,
      color: "from-[#F7DF1E] to-[#E6C200]",
      badge: "Programming",
      emoji: "⚡"
    },
    {
      title: "OpenWeaver Python Programming",
      issuer: "OpenWeaver",
      date: "Jul 2023",
      category: "Programming",
      description: "Python programming fundamentals, data structures, and application development 🐍",
      icon: Code,
      color: "from-[#3776AB] to-[#2E5984]",
      badge: "Programming",
      emoji: "🐍"
    },
    {
      title: "Certificate in Computer Information",
      issuer: "SBTE",
      date: "Jul 2023",
      category: "Technology",
      description: "Comprehensive computer information systems and technology foundations 💻",
      icon: BookOpen,
      color: "from-[#0033FF] to-[#0066FF]",
      badge: "Technology",
      emoji: "💻"
    }
  ];

  const achievements = [
    {
      title: "BSc IT Student",
      institution: "M.S. College, Thane",
      period: "2025 – Present",
      description: "Currently pursuing Bachelor of Science in Information Technology with focus on modern development practices 🎓",
      emoji: "🎓"
    },
    {
      title: "HSC Graduate",
      institution: "M.S. College, Thane", 
      period: "Graduated Mar 2025",
      description: "Completed Higher Secondary Certificate with strong academic performance 📚",
      emoji: "📚"
    },
    {
      title: "SSC Graduate",
      institution: "Bharat English High School, Thane",
      period: "Graduated Mar 2023",
      description: "Successfully completed Secondary School Certificate with excellent grades ⭐",
      emoji: "⭐"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Sketchy background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-20 left-12 w-28 h-28 opacity-10 animate-float-sketchy"
          style={{ 
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/hand-drawn-sketchy-doodle-elements-colle-c1ce4027-20250907051216.jpg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
        
        {/* Floating achievement decorations */}
        <div className="absolute top-32 right-16 text-5xl opacity-8 animate-wiggle">🏆</div>
        <div className="absolute bottom-1/4 left-20 text-4xl opacity-10 animate-bounce-sketchy">📜</div>
        <div className="absolute top-2/3 right-12 text-6xl opacity-5 animate-float-sketchy">🎓</div>
        
        {/* Interactive draggable elements */}
        <Trophy 
          className="absolute top-48 left-1/3 w-8 h-8 text-[#FFD700] opacity-40 draggable animate-wiggle cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('trophy')}
          onDragEnd={() => setDraggedElement(null)}
        />
        <Sparkles 
          className="absolute bottom-48 right-1/4 w-6 h-6 text-[#FF0080] opacity-50 draggable animate-bounce-sketchy cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('sparkles')}
          onDragEnd={() => setDraggedElement(null)}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header with sketchy style */}
          <div className="text-center mb-16">
            <Badge className="sketchy-button bg-[#00FF80] text-white px-4 py-2 text-sm font-medium mb-4 border border-[#00FF80]/30">
              <Award className="w-4 h-4 mr-2 animate-bounce-sketchy" />
              Achievements & Certifications 🏆
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-[#333333] mb-6 sketchy-text">
              Continuous{" "}
              <span className="text-[#0033FF] inline-block animate-wiggle">Learning</span> &{" "}
              <span className="text-[#FF0080] inline-block animate-bounce-sketchy">Growth</span> ✨
            </h2>
            <p className="text-xl text-[#333333]/70 max-w-3xl mx-auto">
              A commitment to professional development through recognized certifications, 
              educational achievements, and continuous skill enhancement! 📈
            </p>
          </div>

          {/* Certifications Grid with sketchy cards */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#333333] mb-8 text-center sketchy-text flex items-center justify-center gap-2">
              Professional Certifications 
              <Coffee className="w-6 h-6 text-[#FF0080] animate-wiggle" />
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <Card 
                  key={index} 
                  className="sketchy-card group hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-gray-200 overflow-hidden bg-white/90 backdrop-blur-sm relative"
                  onMouseEnter={() => setHoveredCert(cert.title)}
                  onMouseLeave={() => setHoveredCert(null)}
                >
                  {/* Certificate decoration */}
                  <div className="absolute top-2 right-2 text-2xl animate-bounce-sketchy opacity-80">
                    {cert.emoji}
                  </div>

                  {/* Certificate Header with sketchy gradient */}
                  <div className={`bg-gradient-to-r ${cert.color} p-4 sketchy-card`}>
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 bg-white/20 backdrop-blur-sm sketchy-button flex items-center justify-center ${hoveredCert === cert.title ? 'animate-wiggle' : ''}`}>
                        <cert.icon className="w-5 h-5 text-white" />
                      </div>
                      <Badge className="sketchy-button bg-white/20 text-white text-xs px-2 py-1 border border-white/30">
                        {cert.badge} ⭐
                      </Badge>
                    </div>
                  </div>

                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-bold text-[#333333] leading-tight group-hover:text-[#0033FF] transition-colors duration-300 sketchy-text">
                      {cert.title}
                    </CardTitle>
                    <div className="flex items-center justify-between text-sm">
                      <CardDescription className="text-[#333333]/70 font-medium">
                        {cert.issuer} 🏢
                      </CardDescription>
                      <div className="flex items-center gap-1 text-[#333333]/60">
                        <Calendar className="w-3 h-3 animate-bounce-sketchy" />
                        {cert.date}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-[#333333]/80 text-sm leading-relaxed mb-3">
                      {cert.description}
                    </p>
                    <Badge variant="outline" className="sketchy-button text-xs border-[#0033FF]/30 text-[#0033FF] bg-[#0033FF]/5">
                      {cert.category} 🎯
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Educational Background with sketchy style */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#333333] mb-8 text-center sketchy-text flex items-center justify-center gap-2">
              Educational Background 
              <GraduationCap className="w-6 h-6 text-[#0033FF] animate-float-sketchy" />
            </h3>
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <Card 
                  key={index} 
                  className="sketchy-card border-2 border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 bg-white/90 backdrop-blur-sm relative"
                  onMouseEnter={() => setHoveredCert(achievement.title)}
                  onMouseLeave={() => setHoveredCert(null)}
                >
                  {/* Achievement emoji */}
                  <div className="absolute top-4 right-4 text-2xl animate-wiggle opacity-70">
                    {achievement.emoji}
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 sketchy-button bg-[#0033FF] flex items-center justify-center flex-shrink-0 ${hoveredCert === achievement.title ? 'animate-bounce-sketchy' : ''}`}>
                        <GraduationCap className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-xl font-bold text-[#333333] mb-1 sketchy-text">{achievement.title}</h4>
                            <p className="text-[#333333]/70 font-medium">{achievement.institution} 🏫</p>
                          </div>
                          <Badge variant="outline" className="sketchy-button border-[#FF0080]/30 text-[#FF0080] bg-[#FF0080]/5">
                            {achievement.period} 📅
                          </Badge>
                        </div>
                        <p className="text-[#333333]/80 leading-relaxed">{achievement.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Stats & Highlights with sketchy animations */}
          <div className="sketchy-card bg-gradient-to-r from-[#0033FF]/5 to-[#FF0080]/5 p-8 md:p-12 relative">
            {/* Decorative corner elements */}
            <div className="absolute top-4 left-4 text-3xl animate-wiggle">🌟</div>
            <div className="absolute top-4 right-4 text-3xl animate-bounce-sketchy">🏆</div>
            <div className="absolute bottom-4 left-4 text-3xl animate-float-sketchy">📚</div>
            <div className="absolute bottom-4 right-4 text-3xl animate-wiggle">⚡</div>

            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-[#333333] mb-4 sketchy-text">Learning Journey Highlights ✨</h3>
              <p className="text-[#333333]/70 max-w-2xl mx-auto">
                Key milestones and achievements that demonstrate my commitment to continuous learning and professional growth! 🚀
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div 
                className="text-center cursor-pointer"
                onMouseEnter={() => setHoveredCert('certifications-count')}
                onMouseLeave={() => setHoveredCert(null)}
              >
                <div className={`sketchy-card w-16 h-16 bg-[#0033FF] flex items-center justify-center mx-auto mb-4 ${hoveredCert === 'certifications-count' ? 'animate-wiggle' : ''} border-2 border-[#0033FF]/20`}>
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-[#333333] mb-2 sketchy-text">7+</h4>
                <p className="text-[#333333]/70">Professional Certifications 📜</p>
              </div>
              
              <div 
                className="text-center cursor-pointer"
                onMouseEnter={() => setHoveredCert('programming-count')}
                onMouseLeave={() => setHoveredCert(null)}
              >
                <div className={`sketchy-card w-16 h-16 bg-[#FF0080] flex items-center justify-center mx-auto mb-4 ${hoveredCert === 'programming-count' ? 'animate-bounce-sketchy' : ''} border-2 border-[#FF0080]/20`}>
                  <Code className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-[#333333] mb-2 sketchy-text">3+</h4>
                <p className="text-[#333333]/70">Programming Languages 💻</p>
              </div>
              
              <div 
                className="text-center cursor-pointer"
                onMouseEnter={() => setHoveredCert('cloud-cert')}
                onMouseLeave={() => setHoveredCert(null)}
              >
                <div className={`sketchy-card w-16 h-16 bg-[#00FFFF] flex items-center justify-center mx-auto mb-4 ${hoveredCert === 'cloud-cert' ? 'animate-float-sketchy' : ''} border-2 border-[#00FFFF]/20`}>
                  <Cloud className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-[#333333] mb-2 sketchy-text">Azure</h4>
                <p className="text-[#333333]/70">Cloud Certified ☁️</p>
              </div>
              
              <div 
                className="text-center cursor-pointer"
                onMouseEnter={() => setHoveredCert('degree-progress')}
                onMouseLeave={() => setHoveredCert(null)}
              >
                <div className={`sketchy-card w-16 h-16 bg-[#00FF80] flex items-center justify-center mx-auto mb-4 ${hoveredCert === 'degree-progress' ? 'animate-wiggle' : ''} border-2 border-[#00FF80]/20`}>
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-[#333333] mb-2 sketchy-text">BSc IT</h4>
                <p className="text-[#333333]/70">Currently Pursuing 🎓</p>
              </div>
            </div>

            {/* Fun learning motivation section */}
            <div className="mt-12 pt-8 border-t-2 border-dashed border-[#333333]/20">
              <h4 className="text-xl font-bold text-[#333333] mb-6 sketchy-text text-center flex items-center justify-center gap-2">
                Learning Never Stops! 
                <Sparkles className="w-6 h-6 text-[#FF0080] animate-bounce-sketchy" />
              </h4>
              <p className="text-center text-[#333333]/70 max-w-2xl mx-auto">
                Always exploring new technologies, taking online courses, and staying updated with the latest industry trends. 
                The journey of learning is endless and exciting! 🚀
              </p>
            </div>
          </div>

          {/* Call to Action with sketchy style */}
          <div className="text-center mt-16">
            <div className="sketchy-card bg-gradient-to-br from-[#FF0080]/10 to-[#00FFFF]/10 p-8 md:p-12 relative">
              <div className="absolute top-4 left-4 text-3xl animate-wiggle">🤝</div>
              <div className="absolute top-4 right-4 text-3xl animate-bounce-sketchy">💼</div>
              
              <h3 className="text-2xl font-bold text-[#333333] mb-4 sketchy-text flex items-center justify-center gap-2">
                Ready to Contribute & Learn More
                <Star className="w-8 h-8 text-[#FFD700] animate-wiggle" />
              </h3>
              <p className="text-[#333333]/70 mb-8 max-w-2xl mx-auto">
                I'm actively seeking opportunities to apply my certified skills and continue growing 
                as a developer in a collaborative, innovative environment! 🌟
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="sketchy-button bg-[#0033FF] hover:bg-[#0033FF]/90 text-white px-8 py-4 border border-[#0033FF]/30"
                >
                  <ExternalLink className="w-5 h-5 mr-2 animate-bounce-sketchy" />
                  View LinkedIn Profile 💼
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="sketchy-button border-2 border-[#FF0080] text-[#FF0080] hover:bg-[#FF0080] hover:text-white px-8 py-4"
                >
                  <Award className="w-5 h-5 mr-2 animate-wiggle" />
                  View Certificates 📜
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};