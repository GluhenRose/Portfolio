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
      className="
        py-16
        sm:py-24
        bg-background
        text-foreground
      "
    >

      <Container>

        <h2
          className="
            mb-10
            text-3xl
            font-bold
            text-warm
            sm:mb-12
            sm:text-4xl
          "
        >
          Projets
        </h2>


        <div
          className="
            grid
            grid-cols-1
            gap-8
            md:grid-cols-2
            lg:grid-cols-3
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



              <div
                className="
                  absolute
                  bottom-4
                  left-4
                  right-4
                  z-10
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/30
                  p-4
                  text-white
                  backdrop-blur-md
                  sm:bottom-5
                  sm:left-5
                  sm:right-5
                  sm:p-5
                "
              >


                <h3
                  className="
                    mb-3
                    text-2xl
                    font-extrabold
                    tracking-tight
                    sm:text-3xl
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
                    mb-4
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
                    mb-4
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
                    flex-col
                    gap-3
                    sm:flex-row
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
                      justify-center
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
                      justify-center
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