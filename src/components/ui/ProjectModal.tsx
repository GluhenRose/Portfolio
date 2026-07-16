import { useCallback, useEffect, useState } from "react"
import type { Project } from "../../types/project"
import { Button } from "./button"

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {

  const [currentImage, setCurrentImage] = useState(0)


  const nextImage = useCallback(() => {
    setCurrentImage((prev) =>
      prev === project.gallery.length - 1 ? 0 : prev + 1
    )
  }, [project.gallery.length])


  const previousImage = useCallback(() => {
    setCurrentImage((prev) =>
      prev === 0 ? project.gallery.length - 1 : prev - 1
    )
  }, [project.gallery.length])


  useEffect(() => {

    const handleKeyDown = (event: KeyboardEvent) => {

      if (event.key === "Escape") {
        onClose()
      }

      if (event.key === "ArrowRight") {
        nextImage()
      }

      if (event.key === "ArrowLeft") {
        previousImage()
      }

    }


    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }

  }, [onClose, nextImage, previousImage])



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
        className="
          w-full
          max-w-3xl
          max-h-[85vh]
          overflow-y-auto
          rounded-xl
          bg-secondary
          p-6
        "
        onClick={(e) => e.stopPropagation()}
      >


        <div className="flex justify-between mb-6">

          <h2 className="text-3xl font-bold text-warm">
            {project.title}
          </h2>


          <button
            onClick={onClose}
            className="text-muted hover:text-foreground"
            aria-label="Fermer"
          >
            ✕
          </button>

        </div>



        <div className="relative mb-6">


          <div
            className="
              h-[350px]
              flex
              items-center
              justify-center
            "
          >

            <img
              src={project.gallery[currentImage]}
              alt={`Capture ${currentImage + 1} du projet ${project.title}`}
              onClick={nextImage}
              className="
                max-h-full
                max-w-full
                rounded-xl
                object-contain
                cursor-pointer
              "
            />

          </div>



          {project.gallery.length > 1 && (

            <>

              <Button
                size="icon"
                onClick={previousImage}
                className="
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  rounded-full
                "
                aria-label="Image précédente"
              >
                ←
              </Button>


              <Button
                size="icon"
                onClick={nextImage}
                className="
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  rounded-full
                "
                aria-label="Image suivante"
              >
                →
              </Button>


            </>

          )}

        </div>



        {project.gallery.length > 1 && (

          <div className="flex justify-center gap-2 mb-8">

            {project.gallery.map((_, index) => (

              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`
                  w-2
                  h-2
                  rounded-full
                  ${
                    currentImage === index
                      ? "bg-primary"
                      : "bg-muted"
                  }
                `}
                aria-label={`Afficher image ${index + 1}`}
              />

            ))}

          </div>

        )}



        <div className="space-y-6">

          <div>
            <h3 className="text-xl font-semibold text-warm">
              Contexte
            </h3>

            <p className="text-muted">
              {project.context}
            </p>
          </div>


          <div>
            <h3 className="text-xl font-semibold text-warm">
              Objectifs
            </h3>

            <p className="text-muted">
              {project.objectives}
            </p>
          </div>


          <div>
            <h3 className="text-xl font-semibold text-warm">
              Compétences développées
            </h3>

            <p className="text-muted">
              {project.skills}
            </p>
          </div>


          <div>
            <h3 className="text-xl font-semibold text-warm">
              Résultats
            </h3>

            <p className="text-muted">
              {project.results}
            </p>
          </div>


          <div>
            <h3 className="text-xl font-semibold text-warm">
              Perspectives d'amélioration
            </h3>

            <p className="text-muted">
              {project.improvements}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}