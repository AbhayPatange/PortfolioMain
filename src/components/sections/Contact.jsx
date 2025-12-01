import React, { useState } from 'react'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import { ArrowRight, Download, Code2, Database, Brain } from 'lucide-react'
import Button from '../ui/Button'
import { Mail, Github, Linkedin, Send } from 'lucide-react'


const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Simulate form submission
    setStatus('sending')
    
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      
      setTimeout(() => setStatus(''), 3000)
    }, 1500)
  }

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/abhaypatange',
      label: 'GitHub',
      color: 'hover:text-gray-300'
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/abhaypatange',
      label: 'LinkedIn',
      color: 'hover:text-blue-400'
    },
    {
      icon: Mail,
      href: 'abhay87927@gmail.com',
      label: 'Email',
      color: 'hover:text-primary-cyan'
    }
  ]

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-black/20">
      <div className="max-w-5xl mx-auto">
        <SectionTitle subtitle="Let's Build Something Great Together!
">
          Get In Touch
        </SectionTitle>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <GlassCard hover={false}>
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6 ">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg glass border border-white/10 focus:border-primary-cyan focus:outline-none focus:ring-2 focus:ring-primary-cyan/20 transition-all text-white"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg glass border border-white/10 focus:border-primary-cyan focus:outline-none focus:ring-2 focus:ring-primary-cyan/20 transition-all text-white"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg glass border border-white/10 focus:border-primary-cyan focus:outline-none focus:ring-2 focus:ring-primary-cyan/20 transition-all text-white resize-none"
                  placeholder="Your message..."
                />
              </div>

              <Button 
                variant="primary" 
                className="w-full"
                type="submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : status === 'success' ? (
                  '✓ Message Sent!'
                ) : (
                  <>
                    Send Message <Send className="inline ml-2" size={18} />
                  </>
                )}
              </Button>

              

              {status === 'success' && (
                <p className="text-green-400 text-sm text-center">
                  Thank you! I'll get back to you soon.
                </p>
              )}
            </form>
              <div className="downloadRes mt-20 ml-2">
                <Button 
                variant="outline" 
                href="/Abhay_Resume.pdf"
              >
                <Download className="inline mr-2" size={20} /> Download Resume
              </Button>
              </div>
          </GlassCard>

          {/* Contact Info */}
          <div className="space-y-8">
            <GlassCard hover={false}>
              <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
              
              <p className="text-gray-300 mb-8">
               I'm currently looking for internship opportunities where I can contribute to real product development and grow with experienced engineers. 
If you'd like to collaborate or discuss an opportunity, feel free to reach out!

              </p>

              <div className="space-y-4">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-lg glass-strong hover:shadow-glass transition-all duration-300 group ${color}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon size={20} />
                    </div>
                    <span className="font-medium">{label}</span>
                  </a>
                ))}
              </div>
            </GlassCard>

            <GlassCard hover={false} className="bg-gradient-primary/10 border-primary-cyan/30">
              <h4 className="font-semibold mb-2 text-primary-cyan">Available for</h4>
              <ul className="space-y-2 text-gray-300">
                <li>✓ Internship opportunities (Web Dev / Full-Stack)</li>
                <li>✓ Real-world product development</li>
                <li>✓ Collaboration with engineering teams</li>
              </ul>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
