import { useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function CosmicContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

   emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  formData,
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
)
    .then((result) => {
      console.log('Message sent:', result.text);
      alert('Message sent successfully!');
      // Reset form after successful send
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, (error) => {
      console.error('Error:', error.text);
      alert('Failed to send message. Please try again.');
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'rohit66rl@gmail.com',
      link: 'mailto:rohit66rl@gmail.com',
      color: '#1E90FF'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Sirsa, Haryana, India',
      link: null,
      color: '#4169E1'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: 'GitHub',
      url: 'https://github.com/Rohit08488',
      color: '#1E90FF'
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/rohit-kumar-904077363',
      color: '#4169E1'
    },
    {
      icon: Twitter,
      name: 'Twitter',
      url: 'https://x.com/RohitKumar20798',
      color: '#00CED1'
    }
  ];

  return (
    <section id="contact" className="min-h-screen px-4 py-20">
      {/* Content */}
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white font-audiowide mb-4">
            <span className="text-[#1E90FF]">{'< '}</span>
            Contact Me
            <span className="text-[#4169E1]">{' />'}</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#1E90FF] to-[#4169E1] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Let's connect and bring your ideas to life. Reach out for collaborations, opportunities, or just to say hello!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-[#0D1F3C]/50 backdrop-blur-sm border border-[#1E90FF]/20 rounded-xl p-8 hover:border-[#1E90FF]/40 transition-all duration-300">
            <h3 className="text-2xl font-bold text-white font-orbitron mb-6">
              Send a Message
            </h3>
            
            <div className="space-y-6">
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full bg-[#0A1428]/80 border border-[#1E90FF]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1E90FF] transition-all duration-300"
                  style={{
                    boxShadow: focusedField === 'name' ? '0 0 20px #1E90FF40' : 'none'
                  }}
                  placeholder="Rohit Kumar"
                />
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full bg-[#0A1428]/80 border border-[#1E90FF]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1E90FF] transition-all duration-300"
                  style={{
                    boxShadow: focusedField === 'email' ? '0 0 20px #1E90FF40' : 'none'
                  }}
                  placeholder="your@email.com"
                />
              </div>

              {/* Subject Input */}
              <div>
                <label htmlFor="subject" className="block text-gray-300 text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full bg-[#0A1428]/80 border border-[#1E90FF]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1E90FF] transition-all duration-300"
                  style={{
                    boxShadow: focusedField === 'subject' ? '0 0 20px #1E90FF40' : 'none'
                  }}
                  placeholder="Project Collaboration"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  required
                  rows="5"
                  className="w-full bg-[#0A1428]/80 border border-[#1E90FF]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1E90FF] transition-all duration-300 resize-none"
                  style={{
                    boxShadow: focusedField === 'message' ? '0 0 20px #1E90FF40' : 'none'
                  }}
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-[#1E90FF] to-[#4169E1] text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#1E90FF]/50 transition-all duration-300 group"
              >
                <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                Send Message
              </button>
            </div>
          </div>

          {/* Contact Info & Social Links */}
          <div className="space-y-8">
            {/* Contact Information Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className="bg-[#0D1F3C]/50 backdrop-blur-sm border border-[#1E90FF]/20 rounded-xl p-6 hover:border-[#1E90FF]/40 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="p-3 rounded-lg"
                        style={{
                          background: `${info.color}20`,
                          border: `1px solid ${info.color}40`
                        }}
                      >
                        <Icon size={24} style={{ color: info.color }} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-gray-400 text-sm font-medium mb-1">
                          {info.title}
                        </h4>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-white font-semibold hover:text-[#1E90FF] transition-colors duration-300"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-white font-semibold">{info.value}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="bg-[#0D1F3C]/50 backdrop-blur-sm border border-[#1E90FF]/20 rounded-xl p-8 hover:border-[#1E90FF]/40 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white font-orbitron mb-6">
                Connect With Me
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#0A1428]/80 border border-[#1E90FF]/30 rounded-lg p-4 hover:border-[#1E90FF] transition-all duration-300 group flex flex-col items-center justify-center gap-2"
                      style={{
                        boxShadow: '0 0 0 rgba(30, 144, 255, 0)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = `0 0 20px ${social.color}60`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 0 0 rgba(30, 144, 255, 0)';
                      }}
                    >
                      <Icon size={28} style={{ color: social.color }} />
                      <span className="text-gray-300 text-xs font-medium">
                        {social.name}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Additional Message */}
            <div className="bg-gradient-to-r from-[#1E90FF]/10 to-[#4169E1]/10 border border-[#1E90FF]/20 rounded-xl p-6">
              <p className="text-gray-300 text-center">
                <span className="text-[#1E90FF] font-bold">Open to opportunities!</span>
                <br />
                I'm currently available for freelance projects and full-time positions.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Audiowide&family=Orbitron:wght@400;500;600;700;800;900&display=swap');
        
        .font-audiowide {
          font-family: 'Audiowide', cursive;
        }
        
        .font-orbitron {
          font-family: 'Orbitron', sans-serif;
        }
      `}</style>
    </section>
  );
}