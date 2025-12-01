import React from 'react'
import { ArrowRight, Download, Code2, Database, Brain } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { scrollToSection } from '../../lib/scrollToSection'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-cyan/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-violet/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <Badge>MERN Full-Stack Developer
</Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Building practical,{' '}
              <span className="text-gradient">user-</span>focused web applications
            </h1>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              I develop full-stack web applications using React, Next.js, Node.js, Express, and MongoDB.
My focus is on clean UI, smooth user experience, and scalable backend architecture.
Actively seeking internship opportunities to contribute to real product development.


            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                variant="primary" 
                onClick={() => scrollToSection('projects')}
                className="group"
              >
                Explore Projects 
 <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button 
                variant="outline" 
                href="/Abhay_Resume.pdf"
              >
                <Download className="inline mr-2" size={20} /> Download Resume
              </Button>
            </div>
          </div>

          {/* Right - Floating Dashboard Cards */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Code Panel */}
            <div className="absolute top-0 right-0 glass-strong rounded-2xl p-6 w-80 shadow-glass animate-float hover:shadow-glass-hover transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <Code2 size={20} />
                </div>
                <span className="font-semibold">Code Quality</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="text-green-400">✓ Clean Architecture</div>
                <div className="text-green-400">✓ Best Practices</div>
                <div className="text-green-400">✓ Maintainable Codebase
</div>
              </div>
            </div>

            {/* Database Panel */}
            <div className="absolute top-32 left-0 glass-strong rounded-2xl p-6 w-72 shadow-glass animate-float-delay hover:shadow-glass-hover transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <Database size={20} />
                </div>
                <span className="font-semibold">Database</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">MongoDB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">CRUD Operations • Schema Validation
</span>
                  <span className="text-primary-cyan"></span>
                </div>
              </div>
            </div>

            {/* FullStack Panel */}
            <div className="absolute bottom-0 right-12 glass-strong rounded-2xl p-6 w-64 shadow-glass animate-float hover:shadow-glass-hover transition-all duration-300" style={{animationDelay: '1s'}}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                  <Brain size={20} />
                </div>
                <span className="font-semibold">Full-Stack Integration</span>
              </div>
              <p className="text-sm text-gray-300">Frontend + Backend</p>
              <p className="text-sm text-gray-300">REST APIs • Authentication</p>
              <p className="text-sm text-gray-300">MongoDB Integration</p>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero