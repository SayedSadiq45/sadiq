"use client";

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Cloud, Database, Smartphone, Globe, GitBranch, MonitorSpeaker, BarChart3, Zap, Star, Rocket, Coffee } from 'lucide-react';
import { useState } from 'react';

export const ServicesSection = () => {
  const [draggedElement, setDraggedElement] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skills = [
    {
      category: "Frontend Development",
      icon: Code,
      color: "bg-[#0033FF]",
      description: "Creating responsive and interactive web applications with a dash of creativity! ✨",
      technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive Design", "SASS", "Vanilla JS"],
      level: "Advanced",
      details: [
        "Modern ES6+ JavaScript features 🚀",
        "Mobile-first responsive design 📱", 
        "Cross-browser compatibility 🌐",
        "Performance optimization ⚡"
      ],
      emoji: "💻"
    },
    {
      category: "Cloud Computing", 
      icon: Cloud,
      color: "bg-[#FF0080]",
      description: "Microsoft Azure fundamentals and cloud solutions that scale to the sky! ☁️",
      technologies: ["Microsoft Azure", "Azure Services", "Cloud Architecture", "AZ-900 Certified"],
      level: "Intermediate",
      details: [
        "Azure Fundamentals (AZ-900) certified 🏆",
        "Virtual machines & storage 💾",
        "Basic cloud architecture 🏗️",
        "Azure monitoring & security 🔒"
      ],
      emoji: "☁️"
    },
    {
      category: "Version Control",
      icon: GitBranch,
      color: "bg-[#00FFFF]",
      description: "Git & GitHub mastery for collaborative development that flows seamlessly! 🌊",
      technologies: ["Git", "GitHub", "Version Control", "Collaboration Workflows"],
      level: "Intermediate",
      details: [
        "Git branching strategies 🌳",
        "Pull request workflows 🔄",
        "Code review processes 👀",
        "Team collaboration tools 🤝"
      ],
      emoji: "🔄"
    },
    {
      category: "Data & Analytics",
      icon: BarChart3,
      color: "bg-[#00FF80]",
      description: "Data visualization and analytics solutions that tell compelling stories! 📊",
      technologies: ["Microsoft Excel", "Data Analysis", "Dashboard Design", "Reporting"],
      level: "Intermediate",
      details: [
        "Advanced Excel formulas & functions 🧮",
        "Data visualization techniques 📈",
        "Interactive dashboard creation 🎛️",
        "Business intelligence reporting 📋"
      ],
      emoji: "📊"
    }
  ];

  const additionalSkills = [
    { name: "Team Collaboration", icon: MonitorSpeaker, emoji: "🤝" },
    { name: "Communication", icon: Globe, emoji: "💬" },
    { name: "Problem Solving", icon: Database, emoji: "🧩" },
    { name: "Time Management", icon: Smartphone, emoji: "⏰" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Sketchy background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-20 left-10 w-24 h-24 opacity-10 animate-float-sketchy"
          style={{ 
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/sketchy-tech-themed-doodles%3a-hand-draw-1d1b1ce0-20250907051246.jpg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
        
        {/* Floating tech emojis */}
        <div className="absolute top-32 right-20 text-4xl animate-wiggle">⚡</div>
        <div className="absolute bottom-40 left-16 text-3xl animate-bounce-sketchy">🚀</div>
        <div className="absolute top-2/3 right-12 text-5xl opacity-10 animate-float-sketchy">💻</div>
        <div className="absolute bottom-20 right-1/3 text-4xl opacity-15 animate-wiggle">🎯</div>
        
        {/* Draggable floating elements */}
        <Star 
          className="absolute top-40 left-1/3 w-6 h-6 text-[#FF0080] opacity-30 draggable animate-wiggle cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('star1')}
          onDragEnd={() => setDraggedElement(null)}
        />
        <Zap 
          className="absolute bottom-32 right-20 w-8 h-8 text-[#00FFFF] opacity-40 draggable animate-bounce-sketchy cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('zap1')}
          onDragEnd={() => setDraggedElement(null)}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header with sketchy style */}
          <div className="text-center mb-16">
            <Badge className="sketchy-button bg-[#FF0080] text-white px-4 py-2 text-sm font-medium mb-4 border border-[#FF0080]/30">
              My Expertise 🎯
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-[#333333] mb-6 sketchy-text">
              Technical Skills &{" "}
              <span className="text-[#0033FF] inline-block animate-wiggle">Capabilities</span> 💪
            </h2>
            <p className="text-xl text-[#333333]/70 max-w-3xl mx-auto">
              Currently pursuing BSc IT at M.S. College, Thane (Expected Graduation: 2028) with hands-on experience in modern web development and cloud technologies! 🎓
            </p>
          </div>

          {/* Main Skills Grid with sketchy cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skills.map((skill, index) => (
              <Card 
                key={index} 
                className="sketchy-card group hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-gray-200 bg-white/80 backdrop-blur-sm relative overflow-hidden"
                onMouseEnter={() => setHoveredSkill(skill.category)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                {/* Skill decoration */}
                <div className="absolute top-4 right-4 text-2xl animate-bounce-sketchy opacity-70">
                  {skill.emoji}
                </div>

                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 ${skill.color} sketchy-button flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${hoveredSkill === skill.category ? 'animate-wiggle' : ''}`}>
                      <skill.icon className="w-8 h-8 text-white" />
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`sketchy-button ${skill.level === 'Advanced' ? 'border-[#00FF80] text-[#00FF80] bg-[#00FF80]/10' : 'border-[#FF0080] text-[#FF0080] bg-[#FF0080]/10'} bg-transparent`}
                    >
                      {skill.level} ⭐
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-[#333333] group-hover:text-[#0033FF] transition-colors duration-300 sketchy-text">
                    {skill.category}
                  </CardTitle>
                  <CardDescription className="text-[#333333]/70">
                    {skill.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-[#333333] text-sm mb-2 sketchy-text">Technologies & Tools: 🛠️</h4>
                      <div className="flex flex-wrap gap-2">
                        {skill.technologies.map((tech, techIndex) => (
                          <span 
                            key={techIndex}
                            className="sketchy-button px-3 py-1 bg-gray-100 text-[#333333] text-sm font-medium hover:bg-gray-200 transition-colors duration-200 border border-gray-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Specific Skills */}
                    <div>
                      <h4 className="font-semibold text-[#333333] text-sm mb-2 sketchy-text">Specific Skills: ✨</h4>
                      <ul className="space-y-1">
                        {skill.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="text-[#333333]/70 text-sm flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-[#0033FF] sketchy-card mt-2 flex-shrink-0 animate-bounce-sketchy"></div>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Skills with fun animations */}
          <div className="sketchy-card bg-gradient-to-r from-[#0033FF]/5 to-[#FF0080]/5 p-8 md:p-12 mb-16 relative">
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 text-3xl animate-wiggle">🌟</div>
            <div className="absolute top-4 right-4 text-3xl animate-float-sketchy">💫</div>
            <div className="absolute bottom-4 left-4 text-3xl animate-bounce-sketchy">🎨</div>
            <div className="absolute bottom-4 right-4 text-3xl animate-wiggle">⚡</div>

            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-[#333333] mb-4 sketchy-text">Soft Skills & Qualities 🌟</h3>
              <p className="text-[#333333]/70 max-w-2xl mx-auto">
                Beyond technical expertise, I bring essential soft skills that enhance team collaboration and project success! 🤝
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              {additionalSkills.map((skill, index) => (
                <div 
                  key={index} 
                  className="text-center group cursor-pointer"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className={`sketchy-card w-16 h-16 bg-white flex items-center justify-center mx-auto mb-4 shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110 ${hoveredSkill === skill.name ? 'animate-wiggle' : ''} border-2 border-gray-100 hover:border-[#0033FF]/30`}>
                    <skill.icon className="w-8 h-8 text-[#0033FF]" />
                  </div>
                  <h4 className="font-semibold text-[#333333] group-hover:text-[#0033FF] transition-colors duration-300 sketchy-text flex items-center justify-center gap-1">
                    {skill.name} {skill.emoji}
                  </h4>
                </div>
              ))}
            </div>
          </div>

          {/* What I Can Do For You with sketchy style */}
          <div className="text-center">
            <h3 className="text-3xl font-bold text-[#333333] mb-8 sketchy-text flex items-center justify-center gap-2">
              What I Can Help You With 
              <Rocket className="w-8 h-8 text-[#FF0080] animate-bounce-sketchy" />
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="sketchy-card text-center p-6 border-2 border-gray-100 hover:border-[#0033FF]/30 hover:shadow-lg transition-all duration-300 bg-white/90 backdrop-blur-sm relative">
                <div className="absolute top-2 right-2 text-xl animate-wiggle">🌐</div>
                <CardContent className="p-0">
                  <div className="w-12 h-12 sketchy-button bg-[#0033FF] flex items-center justify-center mx-auto mb-4 animate-bounce-sketchy">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-[#333333] mb-3 sketchy-text">Web Development</h4>
                  <p className="text-[#333333]/70">
                    Build responsive, modern websites and web applications using the latest technologies and best practices ✨
                  </p>
                </CardContent>
              </Card>

              <Card className="sketchy-card text-center p-6 border-2 border-gray-100 hover:border-[#FF0080]/30 hover:shadow-lg transition-all duration-300 bg-white/90 backdrop-blur-sm relative">
                <div className="absolute top-2 right-2 text-xl animate-float-sketchy">☁️</div>
                <CardContent className="p-0">
                  <div className="w-12 h-12 sketchy-button bg-[#FF0080] flex items-center justify-center mx-auto mb-4 animate-wiggle">
                    <Cloud className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-[#333333] mb-3 sketchy-text">Cloud Solutions</h4>
                  <p className="text-[#333333]/70">
                    Design and implement cloud-based solutions using Microsoft Azure services with AZ-900 certification 🏆
                  </p>
                </CardContent>
              </Card>

              <Card className="sketchy-card text-center p-6 border-2 border-gray-100 hover:border-[#00FFFF]/30 hover:shadow-lg transition-all duration-300 bg-white/90 backdrop-blur-sm relative">
                <div className="absolute top-2 right-2 text-xl animate-bounce-sketchy">📊</div>
                <CardContent className="p-0">
                  <div className="w-12 h-12 sketchy-button bg-[#00FFFF] flex items-center justify-center mx-auto mb-4 animate-float-sketchy">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-[#333333] mb-3 sketchy-text">Data Analysis</h4>
                  <p className="text-[#333333]/70">
                    Create interactive dashboards and analyze data to drive business insights using Excel and visualization tools 📈
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Fun motivational section */}
            <div className="mt-12 p-8 sketchy-card bg-gradient-to-br from-[#FF0080]/10 to-[#00FFFF]/10 relative">
              <div className="absolute top-4 left-4 text-2xl animate-wiggle">🚀</div>
              <div className="absolute top-4 right-4 text-2xl animate-bounce-sketchy">💪</div>
              <h4 className="text-2xl font-bold text-[#333333] mb-4 sketchy-text flex items-center justify-center gap-2">
                Ready to Code Something Amazing? 
                <Coffee className="w-6 h-6 text-[#FF0080] animate-wiggle" />
              </h4>
              <p className="text-[#333333]/70 text-lg max-w-2xl mx-auto">
                Let's collaborate and turn your ideas into reality! I'm passionate about creating solutions that make a difference. ✨
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};