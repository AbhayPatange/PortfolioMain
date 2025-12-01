import React from 'react'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import Badge from '../ui/Badge'
import { skills } from '../../data/skills'

const Skills = () => {
  const categories = [
    { title: 'Frontend', data: skills.frontend, color: 'from-cyan-500 to-blue-500' },
    { title: 'Backend', data: skills.backend, color: 'from-violet-500 to-purple-500' },
    { title: 'Database', data: skills.database, color: 'from-green-500 to-emerald-500' },
    { title: 'Tools', data: skills.Tools, color: 'from-pink-500 to-rose-500' }
  ]

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Technologies I use to build projects">
          Skills & Expertise
        </SectionTitle>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <GlassCard key={category.title} hover={false}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${category.color}`}></div>
                <h3 className="text-2xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.data.map((skill) => (
                  <Badge key={skill.name} className="text-sm">
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills