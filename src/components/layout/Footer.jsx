import React from 'react'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, href: 'https://github.com/abhaypatange', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/abhaypatange', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:abhay.patange@example.com', label: 'Email' }
  ]

  return (
    <footer className="glass-strong border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">

          {/* Social Links */}
          <div className="flex space-x-6">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-cyan transition-transform duration-200 hover:scale-110"
                aria-label={label}
              >
                <Icon size={24} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-400 text-sm">
            <p className="flex items-center justify-center gap-2">
              © {currentYear} Abhay Patange. Built with
              <Heart size={16} className="text-red-500 animate-pulse" />
              using React & Tailwind CSS
            </p>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
