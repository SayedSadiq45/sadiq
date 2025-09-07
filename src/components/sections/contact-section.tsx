"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Phone, Mail, MapPin, MessageCircle, Clock, User, Briefcase, ArrowRight, Zap, Linkedin, Github, Download, Heart, Star, Coffee, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  inquiryType: string;
  message: string;
  preferredContact: string;
}

interface FormErrors {
  [key: string]: string;
}

export const ContactSection = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: '',
    message: '',
    preferredContact: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);
  const [draggedElement, setDraggedElement] = useState<string | null>(null);

  const inquiryTypes = [
    'Job Opportunity 💼',
    'Freelance Project 🚀', 
    'Collaboration 🤝',
    'Internship 🎓',
    'Consultation 💡',
    'General Inquiry 💬'
  ];

  const contactMethods = [
    'Email 📧',
    'Phone Call ☎️',
    'WhatsApp 💚',
    'LinkedIn Message 💼'
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.inquiryType) newErrors.inquiryType = 'Please select inquiry type';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields correctly');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitted(true);
      toast.success('Message sent successfully! I\'ll get back to you soon! 🎉');
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (isSubmitted) {
    return (
      <section className="relative py-20 bg-gradient-to-br from-[#0033FF] via-[#0066FF] to-[#0033FF] overflow-hidden">
        {/* Sketchy Floating Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-20 h-20 sketchy-card bg-[#FF0080] opacity-20 animate-wiggle"></div>
          <div className="absolute top-32 right-20 w-16 h-16 sketchy-card bg-[#00FFFF] opacity-30 animate-bounce-sketchy"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 sketchy-card bg-[#00FF80] opacity-25 animate-float-sketchy"></div>
          <div className="absolute bottom-32 right-1/3 w-24 h-24 sketchy-card bg-[#FF0080] opacity-15 animate-wiggle"></div>
          
          {/* Success decorations */}
          <div className="absolute top-1/4 left-1/3 text-4xl animate-bounce-sketchy opacity-30">🎉</div>
          <div className="absolute bottom-1/4 right-1/4 text-5xl animate-wiggle opacity-20">✨</div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 sketchy-button bg-[#00FF80] mb-6 animate-bounce-sketchy">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 sketchy-text">
                Message Sent! 🎉
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Thank you for reaching out! I've received your message and will get back to you within 24 hours. ⏰
              </p>
            </div>

            <Card className="sketchy-card bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4 sketchy-text">What's Next? 🚀</h3>
                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 sketchy-button bg-[#FF0080] flex items-center justify-center text-white text-sm font-bold mt-1 animate-bounce-sketchy">1</div>
                    <div>
                      <p className="text-white font-medium">Review & Response 👀</p>
                      <p className="text-white/80 text-sm">I'll review your message and get back to you promptly</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 sketchy-button bg-[#00FFFF] flex items-center justify-center text-white text-sm font-bold mt-1 animate-wiggle">2</div>
                    <div>
                      <p className="text-white font-medium">Follow-up 📞</p>
                      <p className="text-white/80 text-sm">We can schedule a call or continue via your preferred contact method</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 sketchy-button bg-[#00FF80] flex items-center justify-center text-white text-sm font-bold mt-1 animate-float-sketchy">3</div>
                    <div>
                      <p className="text-white font-medium">Collaboration 🤝</p>
                      <p className="text-white/80 text-sm">Let's discuss how we can work together on your project</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-8">
              <Button 
                onClick={() => setIsSubmitted(false)}
                variant="outline"
                className="sketchy-button bg-transparent border-white text-white hover:bg-white hover:text-[#0033FF] transition-all duration-300"
              >
                Send Another Message 💌
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 bg-gradient-to-br from-[#0033FF] via-[#0066FF] to-[#0033FF] overflow-hidden">
      {/* Sketchy Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-20 left-10 w-32 h-32 opacity-10 animate-float-sketchy"
          style={{ 
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5b3d184-0727-4090-9092-e3a90f528957/generated_images/hand-drawn-sketchy-character-illustratio-f1aec6c2-20250907051235.jpg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            filter: 'brightness(0) invert(1)'
          }}
        ></div>
        
        <div className="absolute top-40 right-20 w-24 h-24 sketchy-card bg-[#00FFFF] opacity-30 animate-bounce-sketchy"></div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 sketchy-card bg-[#00FF80] opacity-25 animate-wiggle"></div>
        <div className="absolute bottom-60 right-1/3 w-40 h-40 sketchy-card bg-gradient-to-r from-[#FF0080] to-[#00FFFF] opacity-15 animate-float-sketchy"></div>
        <div className="absolute top-1/2 left-1/2 w-60 h-60 sketchy-card bg-gradient-to-r from-[#00FFFF]/10 to-[#FF0080]/10 animate-bounce-sketchy"></div>

        {/* Interactive draggable elements */}
        <Heart 
          className="absolute top-32 left-1/4 w-8 h-8 text-[#FF0080] opacity-40 draggable animate-wiggle cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('heart-contact')}
          onDragEnd={() => setDraggedElement(null)}
        />
        <Star 
          className="absolute bottom-32 right-20 w-6 h-6 text-[#00FF80] opacity-50 draggable animate-bounce-sketchy cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('star-contact')}
          onDragEnd={() => setDraggedElement(null)}
        />
        <Sparkles 
          className="absolute top-2/3 right-12 w-7 h-7 text-[#00FFFF] opacity-40 draggable animate-float-sketchy cursor-grab"
          draggable
          onDragStart={() => setDraggedElement('sparkles-contact')}
          onDragEnd={() => setDraggedElement(null)}
        />

        {/* Fun corner decorations */}
        <div className="absolute top-6 left-6 text-3xl animate-wiggle opacity-30">💌</div>
        <div className="absolute top-6 right-6 text-3xl animate-bounce-sketchy opacity-30">📧</div>
        <div className="absolute bottom-6 left-6 text-3xl animate-float-sketchy opacity-30">🤝</div>
        <div className="absolute bottom-6 right-6 text-3xl animate-wiggle opacity-30">✨</div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="sketchy-button bg-[#FF0080] text-white px-4 py-2 text-sm font-medium mb-4 border border-[#FF0080]/30">
              <MessageCircle className="w-4 h-4 mr-2 animate-bounce-sketchy" />
              Let's Connect 🤝
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 sketchy-text">
              Get In{" "}
              <span className="text-[#00FFFF] inline-block animate-wiggle">Touch</span> ✨
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              I'm always open to discussing new opportunities, exciting projects, or just having a conversation about technology! 
              Let's connect and explore how we can work together! 🚀
            </p>
            
            {/* Quick Contact Options with sketchy style */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a 
                href="mailto:sayedmohdsadiq.786@gmail.com"
                className="sketchy-card flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
                onMouseEnter={() => setHoveredElement('email-quick')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <Mail className={`w-5 h-5 text-[#00FFFF] ${hoveredElement === 'email-quick' ? 'animate-bounce-sketchy' : ''}`} />
                <span className="font-medium">sayedmohdsadiq.786@gmail.com 📧</span>
              </a>
              <a 
                href="https://linkedin.com/in/sayed-sadiq45"
                target="_blank"
                rel="noopener noreferrer"
                className="sketchy-card flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
                onMouseEnter={() => setHoveredElement('linkedin-quick')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <Linkedin className={`w-5 h-5 text-[#0077B5] ${hoveredElement === 'linkedin-quick' ? 'animate-wiggle' : ''}`} />
                <span className="font-medium">LinkedIn Profile 💼</span>
              </a>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Contact Form with sketchy styling */}
            <div className="lg:col-span-2">
              <Card className="sketchy-card bg-white/95 backdrop-blur-sm shadow-2xl border-0 relative">
                {/* Form decoration */}
                <div className="absolute top-4 right-4 text-2xl animate-bounce-sketchy opacity-70">📝</div>
                
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-bold text-[#333333] sketchy-text flex items-center justify-center gap-2">
                    Send Me a Message 
                    <Coffee className="w-6 h-6 text-[#FF0080] animate-wiggle" />
                  </CardTitle>
                  <CardDescription className="text-lg text-[#333333]/70">
                    Whether it's about a job opportunity, project collaboration, or just to say hello - I'd love to hear from you! 🌟
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="fullName" className="text-sm font-medium text-[#333333] sketchy-text">
                          Full Name * 👤
                        </Label>
                        <Input
                          id="fullName"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          className={`sketchy-border h-12 ${errors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-[#0033FF]'}`}
                          placeholder="Your awesome name"
                        />
                        {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium text-[#333333] sketchy-text">
                          Email Address * 📧
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={`sketchy-border h-12 ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-[#0033FF]'}`}
                          placeholder="your.awesome@email.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium text-[#333333] sketchy-text">
                          Phone Number 📱
                        </Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="sketchy-border h-12 border-gray-300 focus:ring-[#0033FF]"
                          placeholder="+91 XXXXXXXXXX"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-medium text-[#333333] sketchy-text">
                          Company/Organization 🏢
                        </Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => handleInputChange('company', e.target.value)}
                          className="sketchy-border h-12 border-gray-300 focus:ring-[#0033FF]"
                          placeholder="Your awesome company"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-[#333333] sketchy-text">
                          Inquiry Type * 🎯
                        </Label>
                        <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange('inquiryType', value)}>
                          <SelectTrigger className={`sketchy-border h-12 ${errors.inquiryType ? 'border-red-500' : 'border-gray-300'}`}>
                            <SelectValue placeholder="What's this about? 🤔" />
                          </SelectTrigger>
                          <SelectContent>
                            {inquiryTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.inquiryType && <p className="text-red-500 text-sm">{errors.inquiryType}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-[#333333] sketchy-text">
                          Preferred Contact Method 📞
                        </Label>
                        <Select value={formData.preferredContact} onValueChange={(value) => handleInputChange('preferredContact', value)}>
                          <SelectTrigger className="sketchy-border h-12 border-gray-300">
                            <SelectValue placeholder="How should I reach you? 🤔" />
                          </SelectTrigger>
                          <SelectContent>
                            {contactMethods.map((method) => (
                              <SelectItem key={method} value={method}>
                                {method}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium text-[#333333] sketchy-text">
                        Your Message * 💬
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        className={`sketchy-border min-h-[120px] resize-none ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-[#0033FF]'}`}
                        placeholder="Tell me about your project, opportunity, or just say hello! I'm excited to hear from you! ✨"
                      />
                      {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 sketchy-button bg-[#FF0080] hover:bg-[#FF0080]/90 text-white font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02] border border-[#FF0080]/30"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white sketchy-card animate-spin"></div>
                          Sending Message... 🚀
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          Send Message 💌
                          <ArrowRight className="w-5 h-5 animate-bounce-sketchy" />
                        </div>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information Sidebar with sketchy cards */}
            <div className="space-y-8">
              {/* Personal Info */}
              <Card 
                className="sketchy-card bg-gradient-to-br from-[#FF0080] to-[#FF0080]/80 text-white border-0 relative"
                onMouseEnter={() => setHoveredElement('personal-info')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <div className="absolute top-4 right-4 text-2xl animate-wiggle opacity-70">👋</div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 sketchy-text">Let's Connect! ✨</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <User className={`w-6 h-6 text-[#00FFFF] mt-1 flex-shrink-0 ${hoveredElement === 'personal-info' ? 'animate-bounce-sketchy' : ''}`} />
                      <div>
                        <p className="font-medium">Sayed Mohammed Sadiq 👨‍💻</p>
                        <p className="text-white/90 text-sm">Web Developer & BSc IT Student</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-6 h-6 text-[#00FFFF] mt-1 flex-shrink-0 animate-wiggle" />
                      <div>
                        <p className="font-medium">Mumbra, Thane, India 🇮🇳</p>
                        <p className="text-white/90 text-sm">Available for remote work 🌍</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-6 h-6 text-[#00FFFF] mt-1 flex-shrink-0 animate-float-sketchy" />
                      <div>
                        <p className="font-medium">Response Time ⏰</p>
                        <p className="text-white/90 text-sm">Usually within 24 hours</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Direct Contact */}
              <Card className="sketchy-card bg-white/95 backdrop-blur-sm border-0 relative">
                <div className="absolute top-4 right-4 text-2xl animate-bounce-sketchy opacity-70">📞</div>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-[#333333] mb-6 sketchy-text">Direct Contact 📱</h3>
                  <div className="space-y-4">
                    <a 
                      href="tel:+91XXXXXXXXXX"
                      className="flex items-center gap-3 p-3 sketchy-card hover:bg-gray-50 transition-colors duration-200 border border-gray-100"
                      onMouseEnter={() => setHoveredElement('phone-direct')}
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      <div className={`w-10 h-10 sketchy-button bg-[#0033FF] flex items-center justify-center ${hoveredElement === 'phone-direct' ? 'animate-wiggle' : ''}`}>
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-[#333333]">+91 XXXXXXXXXX 📱</p>
                        <p className="text-sm text-[#333333]/70">Call or WhatsApp</p>
                      </div>
                    </a>
                    <a 
                      href="mailto:sayedmohdsadiq.786@gmail.com"
                      className="flex items-center gap-3 p-3 sketchy-card hover:bg-gray-50 transition-colors duration-200 border border-gray-100"
                      onMouseEnter={() => setHoveredElement('email-direct')}
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      <div className={`w-10 h-10 sketchy-button bg-[#FF0080] flex items-center justify-center ${hoveredElement === 'email-direct' ? 'animate-bounce-sketchy' : ''}`}>
                        <Mail className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-[#333333]">sayedmohdsadiq.786@gmail.com 📧</p>
                        <p className="text-sm text-[#333333]/70">Email me directly</p>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Social & Portfolio Links */}
              <Card className="sketchy-card bg-gradient-to-br from-[#00FFFF] to-[#00FFFF]/80 text-white border-0 relative">
                <div className="absolute top-4 right-4 text-2xl animate-float-sketchy opacity-70">🌐</div>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-6 sketchy-text">Find Me Online 🌟</h3>
                  <div className="space-y-3">
                    <a 
                      href="https://linkedin.com/in/sayed-sadiq45"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 sketchy-card bg-white/10 hover:bg-white/20 transition-colors duration-200 border border-white/20"
                      onMouseEnter={() => setHoveredElement('linkedin-social')}
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      <Linkedin className={`w-5 h-5 ${hoveredElement === 'linkedin-social' ? 'animate-wiggle' : ''}`} />
                      <span>LinkedIn Profile 💼</span>
                    </a>
                    <a 
                      href="https://sayedsadiq45.github.io/portfolio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 sketchy-card bg-white/10 hover:bg-white/20 transition-colors duration-200 border border-white/20"
                      onMouseEnter={() => setHoveredElement('github-social')}
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      <Github className={`w-5 h-5 ${hoveredElement === 'github-social' ? 'animate-bounce-sketchy' : ''}`} />
                      <span>GitHub Portfolio 💻</span>
                    </a>
                    <Button 
                      variant="outline" 
                      className="sketchy-button w-full bg-transparent border-white text-white hover:bg-white hover:text-[#00FFFF] mt-4"
                    >
                      <Download className="w-4 h-4 mr-2 animate-float-sketchy" />
                      Download Resume 📄
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Availability Status */}
              <Card className="sketchy-card bg-white/95 backdrop-blur-sm border-0 relative">
                <div className="absolute top-4 right-4 text-2xl animate-wiggle opacity-70">🟢</div>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 bg-[#00FF80] sketchy-card animate-bounce-sketchy"></div>
                    <h3 className="text-xl font-bold text-[#333333] sketchy-text">Current Status</h3>
                  </div>
                  <p className="text-[#333333]/80 mb-4">
                    🎓 Currently pursuing BSc IT while actively seeking opportunities to apply my skills in web development and cloud computing!
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-[#0033FF] animate-bounce-sketchy" />
                      <span className="text-[#333333]">Open to full-time positions 💼</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#FF0080] animate-wiggle" />
                      <span className="text-[#333333]">Available for freelance work 🚀</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-[#00FFFF] animate-float-sketchy" />
                      <span className="text-[#333333]">Interested in collaborations 🤝</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};