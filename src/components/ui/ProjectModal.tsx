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
        p-4
        backdrop-blur-sm
      "
      onClick={onClose}
    >


      <div
        role="dialog"
        aria-modal="true"
        className="
          w-full
          max-w-3xl
          max-h-[90vh]
          overflow-y-auto
          rounded-3xl
          border
          border-white/10
          bg-secondary
          p-4
          shadow-2xl
          sm:p-6
        "
        onClick={(e) => e.stopPropagation()}
      >


        <div
          className="
            mb-6
            flex
            items-start
            justify-between
            gap-4
          "
        >

          <h2
            className="
              text-2xl
              font-bold
              text-warm
              sm:text-3xl
            "
          >
            {project.title}
          </h2>


          <button
            onClick={onClose}
            className="
              rounded-full
              p-2
              text-muted
              transition
              hover:bg-white/10
              hover:text-foreground
            "
            aria-label="Fermer"
          >
            ✕
          </button>

        </div>



        <div className="relative mb-6">


          <div
            className="
              flex
              h-[250px]
              items-center
              justify-center
              sm:h-[350px]
            "
          >

            <img
              src={project.gallery[currentImage]}
              alt={`Capture ${currentImage + 1} du projet ${project.title}`}
              loading="lazy"
              decoding="async"
              onClick={nextImage}
              className="
                max-h-full
                max-w-full
                cursor-pointer
                rounded-xl
                object-contain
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
                  left-2
                  top-1/2
                  -translate-y-1/2
                  rounded-full
                  sm:left-3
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
                  right-2
                  top-1/2
                  -translate-y-1/2
                  rounded-full
                  sm:right-3
                "
                aria-label="Image suivante"
              >
                →
              </Button>


            </>

          )}

        </div>



        {project.gallery.length > 1 && (

          <div
            className="
              mb-8
              flex
              justify-center
              gap-2
            "
          >

            {project.gallery.map((_, index) => (

              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`
                  h-2
                  w-2
                  rounded-full
                  transition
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