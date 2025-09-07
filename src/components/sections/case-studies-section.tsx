"use client";

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Calendar, Code, Smartphone, BarChart3, Globe, GitBranch, TrendingUp, Zap, Rocket, Star, Heart } from 'lucide-react';
import { useState } from 'react';

export const CaseStudiesSection = () => {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [draggedElement, setDraggedElement] = useState<string | null>(null);

  const projects = [
    {
      title: "Personal Portfolio Website",
      subtitle: "Modern portfolio showcasing responsive design mastery ✨",
      period: "Jul 2025 – Present",
      category: "Web Development", 
      status: "In Progress",
      description: "A responsive portfolio website showcasing my skills, projects, and experience with modern UI/UX design principles and performance optimization! Built with love and lots of coffee ☕",
      keyMetrics: [
        { label: "Load Time", value: "<2s", change: "Fast Performance", emoji: "⚡" },
        { label: "Mobile Score", value: "100%", change: "Responsive", emoji: "📱" },
        { label: "Tech Stack", value: "Modern", change: "Latest Standards", emoji: "🚀" }
      ],
      features: [
        "Mobile-first responsive design approach 📱",
        "Modern UI/UX with smooth CSS animations ✨",
        "Git version control for development workflow 🔄",
        "Performance optimization & SEO-friendly structure 🎯",
        "Cross-browser compatibility testing 🌐"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Git", "Responsive Design", "SEO"],
      links: {
        live: "https://sayedsadiq45.github.io/portfolio",
        github: "#"
      },
      color: "from-[#0033FF] to-[#0066FF]",
      icon: Globe,
      emoji: "🌐"
    },
    {
      title: "E-commerce Dashboard",
      subtitle: "Interactive analytics dashboard with role-based access 📊",
      period: "Mar 2025 – Jun 2025",
      category: "Data Analytics",
      status: "Completed",
      description: "An interactive admin dashboard for e-commerce analytics featuring data visualizations, role-based access control, and real-time API integration. Making data beautiful and actionable! 📈",
      keyMetrics: [
        { label: "Data Points", value: "1000+", change: "Visualized", emoji: "📊" },
        { label: "API Integration", value: "RESTful", change: "Real-time", emoji: "🔄" },
        { label: "Access Control", value: "Role-based", change: "Secure", emoji: "🔒" }
      ],
      features: [
        "Interactive charts for sales analytics & trends 📈",
        "Responsive admin panel with clean interface 🎨",
        "Multi-role access control system 🔐",
        "RESTful API integration for live data 🌊",
        "Real-time data updates and advanced filtering ⚡"
      ],
      technologies: ["JavaScript", "REST APIs", "Data Visualization", "Dashboard UI", "Chart.js"],
      links: {
        live: "#",
        github: "#"
      },
      color: "from-[#FF0080] to-[#FF0066]",
      icon: BarChart3,
      emoji: "📊"
    }
  ];

  const skills = [
    { name: "HTML5", icon: Code, color: "text-[#E34F26]", emoji: "🏗️" },
    { name: "CSS3", icon: Code, color: "text-[#1572B6]", emoji: "🎨" },
    { name: "JavaScript", icon: Code, color: "text-[#F7DF1E]", emoji: "⚡" },
    { name: "Git & GitHub", icon: GitBranch, color: "text-[#F05032]", emoji: "🔄" },
    { name: "Responsive Design", icon: Smartphone, color: "text-[#0033FF]", emoji: "📱" },
    { name: "REST APIs", icon: Globe, color: "text-[#FF0080]", emoji: "🌐" },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Sketchy background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-16 right-12 w-32 h-32 opacity-10 animate-float-sketchy"
          style={{ 
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/hand-drawn-sketchy-doodle-elements-colle-c1ce4027-20250907051216.jpg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
        
        {/* Floating project-themed decorations */}
        <div className="absolute top-1/4 left-8 text-6xl opacity-5 animate-wiggle">💻</div>
        <div className="absolute bottom-1/3 right-16 text-5xl opacity-8 animate-bounce-sketchy">🚀</div>
        <div className="absolute top-2/3 left-20 text-4xl opacity-10 animate-float-sketchy">⚡</div>
        
        {/* Interactive draggable elements */}
        <Star 
          className="absolute top-40 right-1/3 w-8 h-8 text-[#FF0080] opacity-30 draggable animate-wiggle cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('star-project')}
          onDragEnd={() => setDraggedElement(null)}
        />
        <Heart 
          className="absolute bottom-40 left-1/4 w-6 h-6 text-[#00FFFF] opacity-40 draggable animate-bounce-sketchy cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('heart-project')}
          onDragEnd={() => setDraggedElement(null)}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header with sketchy style */}
          <div className="text-center mb-16">
            <Badge className="sketchy-button bg-[#00FFFF] text-white px-4 py-2 text-sm font-medium mb-4 border border-[#00FFFF]/30">
              My Projects 🚀
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-[#333333] mb-6 sketchy-text">
              Featured{" "}
              <span className="text-[#FF0080] inline-block animate-wiggle">Projects</span> &{" "}
              <span className="text-[#00FFFF] inline-block animate-bounce-sketchy">Work</span> ✨
            </h2>
            <p className="text-xl text-[#333333]/70 max-w-3xl mx-auto">
              A showcase of my recent projects demonstrating technical skills, problem-solving abilities, 
              and commitment to creating high-quality digital solutions! 🎯
            </p>
          </div>

          {/* Projects Grid with sketchy cards */}
          <div className="space-y-12 mb-16">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className="sketchy-card overflow-hidden border-2 border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 bg-white/90 backdrop-blur-sm relative"
                onMouseEnter={() => setHoveredProject(project.title)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Floating project emoji */}
                <div className="absolute top-4 right-4 text-3xl animate-bounce-sketchy opacity-70">
                  {project.emoji}
                </div>
                
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Project Visual with sketchy border */}
                  <div className={`bg-gradient-to-r ${project.color} p-8 flex items-center justify-center lg:col-span-1 relative sketchy-card`}>
                    <div className="text-center">
                      <div className={`w-20 h-20 bg-white/20 backdrop-blur-sm sketchy-button flex items-center justify-center mx-auto mb-4 ${hoveredProject === project.title ? 'animate-wiggle' : ''}`}>
                        <project.icon className="w-10 h-10 text-white" />
                      </div>
                      <Badge className="sketchy-button bg-white/20 text-white px-3 py-1 text-sm border border-white/30">
                        {project.category} 🎯
                      </Badge>
                    </div>
                    {/* Fun sketch-style placeholder */}
                    <div className="absolute bottom-4 right-4 text-white/60 text-xs sketchy-text">
                      Screenshots coming soon! 📸
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="lg:col-span-2">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <CardTitle className="text-2xl font-bold text-[#333333] mb-1 sketchy-text group-hover:text-[#0033FF] transition-colors duration-300">
                            {project.title}
                          </CardTitle>
                          <p className="text-[#0033FF] font-medium text-lg mb-2 sketchy-text">{project.subtitle}</p>
                          <div className="flex items-center gap-4 text-sm text-[#333333]/70">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4 animate-bounce-sketchy" />
                              {project.period}
                            </div>
                            <Badge 
                              variant="outline" 
                              className={`sketchy-button ${project.status === 'Completed' ? 'border-[#00FF80] text-[#00FF80] bg-[#00FF80]/10' : 'border-[#FF0080] text-[#FF0080] bg-[#FF0080]/10'} bg-transparent`}
                            >
                              {project.status} {project.status === 'Completed' ? '✅' : '🚧'}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <CardDescription className="text-[#333333]/80 text-base leading-relaxed">
                        {project.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      {/* Key Metrics with sketchy styling */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-[#333333] mb-3 sketchy-text">Key Results: 🎯</h4>
                        <div className="grid md:grid-cols-3 gap-4">
                          {project.keyMetrics.map((metric, metricIndex) => (
                            <div key={metricIndex} className="sketchy-card bg-gray-50 p-3 text-center border border-gray-200 hover:bg-gray-100 transition-colors duration-200">
                              <div className="text-lg font-bold text-[#333333] sketchy-text flex items-center justify-center gap-1">
                                {metric.value} {metric.emoji}
                              </div>
                              <div className="text-sm text-[#333333]/70">{metric.label}</div>
                              <div className="text-xs text-[#0033FF] font-medium">{metric.change}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Key Features with fun styling */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-[#333333] mb-3 sketchy-text">Key Features: ✨</h4>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {project.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start gap-2 text-sm text-[#333333]/80 p-2 sketchy-card bg-gray-50/50 border border-gray-100">
                              <div className="w-1.5 h-1.5 bg-[#0033FF] sketchy-card mt-2 flex-shrink-0 animate-bounce-sketchy"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies with sketchy badges */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-[#333333] mb-3 sketchy-text">Technologies Used: 🛠️</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <span 
                              key={techIndex}
                              className="sketchy-button px-3 py-1 bg-gray-100 text-[#333333] text-sm font-medium hover:bg-gray-200 transition-colors duration-200 border border-gray-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons with sketchy styling */}
                      <div className="flex gap-3">
                        {project.links.live !== "#" && (
                          <Button 
                            size="sm" 
                            className="sketchy-button bg-[#0033FF] hover:bg-[#0033FF]/90 text-white border border-[#0033FF]/30"
                            asChild
                          >
                            <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2 animate-bounce-sketchy" />
                              View Live Project 🚀
                            </a>
                          </Button>
                        )}
                        {project.links.github !== "#" && (
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="sketchy-button border-[#333333] text-[#333333] hover:bg-[#333333] hover:text-white"
                            asChild
                          >
                            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2 animate-wiggle" />
                              View Source Code 💻
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Skills Showcase with sketchy style */}
          <div className="sketchy-card bg-gradient-to-r from-[#0033FF]/5 to-[#FF0080]/5 p-8 md:p-12 relative">
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 text-3xl animate-wiggle">🛠️</div>
            <div className="absolute top-4 right-4 text-3xl animate-bounce-sketchy">⚡</div>
            <div className="absolute bottom-4 left-4 text-3xl animate-float-sketchy">🚀</div>
            <div className="absolute bottom-4 right-4 text-3xl animate-wiggle">💻</div>

            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-[#333333] mb-4 sketchy-text">Technologies I Work With 🛠️</h3>
              <p className="text-[#333333]/70 max-w-2xl mx-auto">
                A comprehensive toolkit of technologies and frameworks I use to bring ideas to life! ✨
              </p>
            </div>
            
            <div className="grid md:grid-cols-6 gap-6">
              {skills.map((skill, index) => (
                <div 
                  key={index} 
                  className="text-center group cursor-pointer"
                  onMouseEnter={() => setHoveredProject(skill.name)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className={`sketchy-card w-16 h-16 bg-white flex items-center justify-center mx-auto mb-3 shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110 border-2 border-gray-100 hover:border-gray-300 ${hoveredProject === skill.name ? 'animate-wiggle' : ''}`}>
                    <skill.icon className={`w-8 h-8 ${skill.color}`} />
                  </div>
                  <h4 className="font-medium text-[#333333] text-sm group-hover:text-[#0033FF] transition-colors duration-300 sketchy-text flex items-center justify-center gap-1">
                    {skill.name} {skill.emoji}
                  </h4>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action with sketchy style */}
          <div className="text-center mt-16">
            <div className="sketchy-card bg-gradient-to-br from-[#FF0080]/10 to-[#00FFFF]/10 p-8 md:p-12 relative">
              <div className="absolute top-4 left-4 text-3xl animate-wiggle">🤝</div>
              <div className="absolute top-4 right-4 text-3xl animate-bounce-sketchy">✨</div>
              
              <h3 className="text-2xl font-bold text-[#333333] mb-4 sketchy-text flex items-center justify-center gap-2">
                Interested in Working Together?
                <Rocket className="w-8 h-8 text-[#FF0080] animate-float-sketchy" />
              </h3>
              <p className="text-[#333333]/70 mb-8 max-w-2xl mx-auto">
                I'm always open to discussing new opportunities, collaborations, or interesting projects. 
                Let's connect and explore how we can work together! 🚀
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="sketchy-button bg-[#FF0080] hover:bg-[#FF0080]/90 text-white px-8 py-4 border border-[#FF0080]/30"
                >
                  <ExternalLink className="w-5 h-5 mr-2 animate-bounce-sketchy" />
                  View Full Portfolio 🎨
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="sketchy-button border-2 border-[#0033FF] text-[#0033FF] hover:bg-[#0033FF] hover:text-white px-8 py-4"
                >
                  <TrendingUp className="w-5 h-5 mr-2 animate-wiggle" />
                  Get In Touch 💌
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};