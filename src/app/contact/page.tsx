"use client";

import { useState } from 'react';
import Link from 'next/link';
import { SocialLinks, SocialPlatform } from '@/components/ui/social';
import Squares from '@/components/Squares';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    content: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setSubmitStatus({
        success: true,
        message: 'Message sent successfully! We will get back to you soon.'
      });
      
      // Reset form
      setFormData({ email: '', subject: '', content: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to send message. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Define the social media platforms to display
  const socialPlatforms: SocialPlatform[] = [
    'github',
    'linkedin',
    'instagram',
    'youtube'
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Main Content */}
      <main className="pt-32 pb-16 min-h-screen relative">
        {/* Animated grid background */}
        <div className="absolute inset-0 z-0">
          <Squares
            speed={0.5}
            squareSize={40}
            direction="diagonal"
            borderColor="#ffffff22"
            hoverFillColor="#ffffff18"
          />
        </div>

        <div className="mx-auto w-[min(1100px,95%)] relative z-10">
          {/* Gradient Title */}
          <div className="text-center mb-12">
            <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">
              Get In Touch
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Have questions or want to collaborate? We'd love to hear from you!
            </p>
          </div>

        {/* Contact Form Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="backdrop-blur-xl bg-white/10 dark:bg-black/20 rounded-2xl p-8 border border-white/20 shadow-xl">
            <h2 className="text-3xl font-bold text-[var(--cs-blue)] mb-8 text-center">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">
                  Your Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/20 dark:bg-black/30 backdrop-blur-sm text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-[var(--cs-yellow)] focus:border-transparent transition-all"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground/80 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/20 dark:bg-black/30 backdrop-blur-sm text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-[var(--cs-yellow)] focus:border-transparent transition-all"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="content" className="block text-sm font-medium text-foreground/80 mb-2">
                  Message
                </label>
                <textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/20 dark:bg-black/30 backdrop-blur-sm text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-[var(--cs-yellow)] focus:border-transparent transition-all resize-none"
                  placeholder="Tell us more about your message..."
                />
              </div>

              <div className="text-center space-y-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-8 py-3 bg-[var(--cs-yellow)] text-black font-bold rounded-xl hover:bg-[var(--cs-yellow)]/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {submitStatus && (
                  <div className={`p-3 rounded-lg text-sm ${submitStatus.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {submitStatus.message}
                  </div>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* Social Media Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[var(--cs-blue)] mb-8">Connect With Us</h2>
            <p className="text-lg text-foreground/70 mb-12 max-w-2xl mx-auto">
              Follow us on social media to stay updated with our latest events, projects, and announcements.
            </p>
            <div className="mt-6">
              <SocialLinks 
                platforms={socialPlatforms}
                className="justify-center"
                size={8}
              />
            </div>
          </div>
        </section>

        
        </div>
      </main>
    </div>
  );
}
