import React from 'react'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import { experience } from '../../data/experience'
import { Briefcase } from 'lucide-react'

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionTitle subtitle="My professional journey">
          Experience
        </SectionTitle>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <GlassCard key={exp.id} className="relative">
              {/* Timeline Line */}
              {index !== experience.length - 1 && (
                <div className="absolute left-6 top-20 bottom-0 w-0.5 bg-gradient-to-b from-primary-cyan/50 to-transparent hidden md:block"></div>
              )}

              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow-cyan">
                    <Briefcase size={24} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                    <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                    <span className="text-primary-cyan text-sm font-medium mt-1 sm:mt-0">
                      {exp.period}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 mb-4">{exp.company}</p>
                  
                  <ul className="space-y-2 mb-5">
                    {exp.points.map((point, idx) => (
                      <li key={idx} className="flex gap-3 text-gray-300">
                        <span className="text-primary-cyan mt-1.5 flex-shrink-0">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-gray-400 mb-4">{exp.outcome}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience