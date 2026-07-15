import { useEffect } from "react"
import type { Project } from "../../types/project"

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleEscape)

    return () => {
      window.removeEventListener("keydown", handleEscape)
    }
  }, [onClose])


  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/70
        px-4
      "
      onClick={onClose}
    >

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="
          max-w-3xl
          max-h-[90vh]
          overflow-y-auto
          rounded-xl
          border
          border-primary
          bg-secondary
          p-8
        "
        onClick={(e) => e.stopPropagation()}
      >

        <button
          onClick={onClose}
          aria-label="Fermer la fenêtre du projet"
          className="
            mb-6
            text-muted
            hover:text-foreground
          "
        >
          ✕ Fermer
        </button>


        <h2
          id="project-title"
          className="text-3xl font-bold text-warm mb-2"
        >
          {project.title}
        </h2>


        <p className="text-muted mb-4">
          {project.description}
        </p>


        <p className="text-sm text-warm mb-6">
          {project.type}
        </p>


        <div className="space-y-4 mb-6">

          {project.gallery.map((image) => (
            <img
              key={image}
              src={image}
              alt={`Capture du projet ${project.title}`}
              className="
                w-full
                rounded-lg
              "
            />
          ))}

        </div>


        <div className="space-y-5 text-foreground">

          <div>
            <h3 className="font-semibold text-warm">
              Contexte
            </h3>
            <p>{project.context}</p>
          </div>


          <div>
            <h3 className="font-semibold text-warm">
              Objectifs
            </h3>
            <p>{project.objectives}</p>
          </div>


          <div>
            <h3 className="font-semibold text-warm">
              Compétences développées
            </h3>
            <p>{project.skills}</p>
          </div>


          <div>
            <h3 className="font-semibold text-warm">
              Résultats
            </h3>
            <p>{project.results}</p>
          </div>


          <div>
            <h3 className="font-semibold text-warm">
              Perspectives d'amélioration
            </h3>
            <p>{project.improvements}</p>
          </div>

        </div>


        <div className="flex flex-wrap gap-2 mt-6">

          {project.stack.map((tech) => (
            <span
              key={tech}
              className="
                rounded-full
                bg-primary/20
                px-3
                py-1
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
          className="
            inline-block
            mt-8
            rounded-full
            bg-primary
            px-5
            py-2
            hover:bg-accent
          "
        >
          Voir le GitHub
        </a>


      </div>

    </div>
  )
}