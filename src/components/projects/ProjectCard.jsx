import React from 'react'
import GlassCard from '../ui/GlassCard'
import Badge from '../ui/Badge'
import { ExternalLink, Github } from 'lucide-react'

const ProjectCard = ({ project }) => {
  return (
    <GlassCard className="flex flex-col h-full">
      <div className="flex-1">
        <p className="text-gray-300 mb-4 leading-relaxed">
          {project.label}
        </p>

        <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-primary-cyan transition-colors">
          {project.name}
        </h3>

        <p className="text-gray-300 mb-4 leading-relaxed">
          {project.description}
        </p>

        <p className="text-gray-300 mb-4 leading-relaxed">
          {project.highlights}
        </p>

        <p className="text-gray-300 mb-4 leading-relaxed">
          {project.status}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </div>

      

      <div className="flex gap-4 pt-4 border-t border-white/10">
        {project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary-cyan hover:text-primary-violet transition-colors font-medium"
          >
            <ExternalLink size={18} />
            <span>Live Demo</span>
          </a>
        )}

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-medium"
          >
            <Github size={18} />
            <span>Code</span>
          </a>
        )}
      </div>
    </GlassCard>
  )
}

export default ProjectCard
