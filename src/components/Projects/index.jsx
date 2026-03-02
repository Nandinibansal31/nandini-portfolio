import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { SectionHeader } from '../UI'
import { PROJECTS } from '../../data'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="py-32" style={{ background: '#050A14' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader label="My Work" title="Featured Projects" />

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
