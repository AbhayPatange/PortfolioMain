import React from 'react'
import SectionTitle from '../ui/SectionTitle'
import ProjectCard from '../projects/ProjectCard'
import { projects } from '../../data/projects'

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-black/20">
      <div className="max-w-7xl mx-auto">
        
        <SectionTitle subtitle="Things I’ve built to learn, improve, and solve real problems">
          Projects
        </SectionTitle>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects