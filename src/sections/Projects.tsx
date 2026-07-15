import { useState } from "react"
import type { Project } from "../types/project"

import projects from "../data/projects.json"
import Container from "../components/ui/Container"
import ProjectModal from "../components/ui/ProjectModal"

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section
      id="projects"
      className="py-24 bg-background text-foreground"
    >

      <Container>

        <h2 className="text-4xl font-bold mb-12 text-warm">
          Projets
        </h2>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


          {projects.map((project) => (

            <div
              key={project.title}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setSelectedProject(project)
                }
              }}
              className="
                cursor-pointer
                overflow-hidden
                rounded-xl
                border
                border-primary
                bg-secondary
                transition
                hover:-translate-y-1
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-primary
              "
            >

              <img
                src={project.image}
                alt={`Screenshot du projet ${project.title}`}
                className="w-full h-48 object-cover"
              />


              <div className="p-6">


                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {project.title}
                </h3>


                <p className="text-muted mb-5 leading-relaxed">
                  {project.description}
                </p>


                <p className="text-sm text-warm mb-4">
                  {project.type}
                </p>


                <div className="flex flex-wrap gap-2 mb-6">

                  {project.stack.map((tech) => (

                    <span
                      key={tech}
                      className="
                        px-3
                        py-1
                        rounded-full
                        bg-primary/20
                        text-foreground
                        text-sm
                      "
                    >
                      {tech}
                    </span>

                  ))}

                </div>


                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="
                    inline-flex
                    items-center
                    rounded-full
                    bg-primary
                    px-4
                    py-2
                    text-sm
                    text-foreground
                    transition
                    hover:bg-accent
                  "
                >
                  Voir le GitHub
                </a>


              </div>

            </div>

          ))}


        </div>


        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}


      </Container>

    </section>
  )
}