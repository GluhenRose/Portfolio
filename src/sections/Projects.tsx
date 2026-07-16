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


        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
          "
        >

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
                group
                relative
                aspect-[461/851]
                cursor-pointer
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                transition-all
                duration-500
                hover:-translate-y-3
                hover:shadow-2xl
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-primary
              "
            >


              {/* Image de fond */}
              <img
                src={project.background}
                alt={`Fond du projet ${project.title}`}
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                  object-top
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />


              {/* Overlay */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/95
                  via-black/50
                  to-transparent
                "
              />


              {/* Contenu */}
              <div
                className="
                  absolute
                  bottom-5
                  left-5
                  right-5
                  z-10
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/30
                  p-5
                  text-white
                  backdrop-blur-md
                "
              >


                <h3
                  className="
                    mb-3
                    text-3xl
                    font-extrabold
                    tracking-tight
                  "
                >
                  {project.title}
                </h3>


                <p
                  className="
                    mb-4
                    w-fit
                    rounded-full
                    bg-primary/20
                    px-3
                    py-1
                    text-xs
                    font-medium
                    uppercase
                    tracking-wider
                    text-warm
                  "
                >
                  {project.type}
                </p>


                <p
                  className="
                    mb-5
                    line-clamp-3
                    text-sm
                    leading-relaxed
                    text-white/80
                  "
                >
                  {project.description}
                </p>


                <div
                  className="
                    mb-5
                    flex
                    flex-wrap
                    gap-2
                  "
                >

                  {project.stack.map((tech) => (

                    <span
                      key={tech}
                      className="
                        rounded-full
                        border
                        border-white/20
                        bg-white/10
                        px-3
                        py-1
                        text-xs
                        text-white/90
                        backdrop-blur-sm
                      "
                    >
                      {tech}
                    </span>

                  ))}

                </div>


                <div
                  className="
                    flex
                    flex-wrap
                    gap-3
                  "
                >

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedProject(project)
                    }}
                    className="
                      inline-flex
                      items-center
                      rounded-full
                      bg-primary
                      px-5
                      py-2
                      text-sm
                      font-semibold
                      text-foreground
                      transition
                      hover:scale-105
                      hover:bg-accent
                    "
                  >
                    Découvrir →
                  </button>


                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="
                      inline-flex
                      items-center
                      rounded-full
                      border
                      border-white/30
                      bg-white/10
                      px-5
                      py-2
                      text-sm
                      font-medium
                      text-white
                      backdrop-blur-sm
                      transition
                      hover:bg-white/20
                    "
                  >
                    GitHub ↗
                  </a>

                </div>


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