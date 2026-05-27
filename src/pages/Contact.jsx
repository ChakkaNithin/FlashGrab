import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/social';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Simulate sending email to contact@flashgrab.in (1.2 seconds)
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <div className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="text-center mb-12">
        <span className="text-[#8B5CF6] text-xs font-outfit font-bold uppercase tracking-widest bg-[#8B5CF6]/10 px-3 py-1 rounded border border-[#8B5CF6]/25">
          Get In Touch
        </span>
        <h1 className="font-outfit font-black text-4xl sm:text-5xl uppercase tracking-tighter text-white mt-4">
          We are Here to Help
        </h1>
        <p className="text-white/50 text-sm max-w-md mx-auto leading-relaxed mt-2.5">
          Have an order query or questions about products? Reach out and our support crew will resolve it in 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Contact Information (4 cols) */}
        <div className="md:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-4">
            <h3 className="font-outfit font-black text-sm uppercase tracking-wider text-white border-b border-white/5 pb-2.5">
              Direct Support
            </h3>
            
            <div className="flex gap-3 items-center text-xs">
              <div className="p-2 bg-primary/10 rounded-lg text-primary border border-primary/15">
                <Mail className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-white/40 block">Email Address</span>
                <a href={`mailto:${BRAND_CONFIG.email}`} className="font-mono text-white font-bold hover:text-primary transition-colors">
                  {BRAND_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex gap-3 items-center text-xs">
              <div className="p-2 bg-[#06B6D4]/10 rounded-lg text-[#06B6D4] border border-[#06B6D4]/15">
                <MessageSquare className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-white/40 block">Instagram Support</span>
                <a href={BRAND_CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="font-outfit text-white font-bold hover:text-[#06B6D4] transition-colors">
                  @flashgrab
                </a>
              </div>
            </div>
          </div>

          {/* Guidelines Box */}
          <div className="p-6 rounded-2xl bg-[#111115]/40 border border-white/5 text-xs text-white/40 leading-relaxed space-y-2">
            <p className="font-outfit font-bold text-white/80">⏱️ Response Timeline</p>
            <p>Our average support queue wait time is less than 6 hours. For swift resolution of damaged or wrong items, please include your order ID and attach photos.</p>
          </div>
        </div>

        {/* Right Side: Interactive Form (8 cols) */}
        <div className="md:col-span-8">
          {isSubmitted ? (
            /* Success confirmation card */
            <div className="p-8 rounded-2xl glass-card border border-green-500/25 text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-green-500/10 text-green-400 rounded-full border border-green-500/30">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>
              </div>
              <h3 className="font-outfit font-black text-xl uppercase text-white">Message Transmitted!</h3>
              <p className="text-white/50 text-sm max-w-sm mx-auto leading-relaxed">
                Thank you for contacting FlashGrab. Our response dispatch team has received your query and will reply via email shortly.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn-flash text-xs font-bold uppercase"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            /* Contact Form */
            <form onSubmit={handleContactSubmit} className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 space-y-4">
              <h3 className="font-outfit font-black text-base uppercase text-white mb-2">
                Transmit Query Form
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-[#16161C] border border-white/5 focus:border-primary/50 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none outline-none transition-all"
                />
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-[#16161C] border border-white/5 focus:border-primary/50 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none transition-all"
                />
              </div>

              <input
                required
                type="text"
                name="subject"
                placeholder="Topic / Subject (e.g. Order Tracking, Support)"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 focus:border-primary/50 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none transition-all"
              />

              <textarea
                required
                name="message"
                rows={5}
                placeholder="Your Message..."
                value={formData.message}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 focus:border-primary/50 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none transition-all resize-none"
              />

              <button
                type="submit"
                disabled={isSending}
                className="btn-flash w-full py-3.5 rounded-xl font-outfit font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2"
              >
                {isSending ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Transmitting...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Transmit Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
