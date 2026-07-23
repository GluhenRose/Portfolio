import Container from "../components/ui/Container"
import ShineBorder from "../components/ui/magicui/shine-border"
import {
  Code2,
  Palette,
  Wrench,
  Accessibility,
} from "lucide-react"


const skills = [
  {
    title: "Front-End",
    icon: Code2,
    description: "Création d'interfaces modernes et interactives.",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
    ],
  },
  {
    title: "Styling",
    icon: Palette,
    description: "Design d'interfaces responsives et élégantes.",
    technologies: [
      "Tailwind CSS",
      "shadcn/ui",
      "Magic UI",
    ],
  },
  {
    title: "Outils",
    icon: Wrench,
    description: "Organisation et gestion de projets web.",
    technologies: [
      "Git",
      "GitHub",
      "Vite",
      "VS Code",
    ],
  },
  {
    title: "UX & Qualité",
    icon: Accessibility,
    description: "Création d'expériences accessibles et optimisées.",
    technologies: [
      "Responsive",
      "SEO",
      "Accessibilité",
      "Lighthouse",
    ],
  },
]


export default function Skills() {
  return (
    <section
      id="skills"
      className="
        py-16
        bg-background
        text-foreground
        sm:py-24
      "
    >

      <Container>

        <div className="mb-10 sm:mb-12">

          <h2
            className="
              text-3xl
              font-bold
              text-warm
              sm:text-4xl
            "
          >
            Compétences
          </h2>


          <p
            className="
              mt-4
              max-w-2xl
              text-sm
              leading-relaxed
              text-muted
              sm:text-base
            "
          >
            Un ensemble de technologies et de pratiques utilisées
            pour concevoir des interfaces modernes, performantes
            et accessibles.
          </p>

        </div>



        <div
          className="
            grid
            grid-cols-1
            gap-5
            md:grid-cols-2
            md:gap-6
          "
        >

          {skills.map((skill) => {

            const Icon = skill.icon

            return (
              <ShineBorder
                key={skill.title}
                className="
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-secondary/40
                  backdrop-blur-md
                "
              >

                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-16
                    -top-16
                    h-56
                    w-56
                    rounded-full
                    bg-gradient-to-br
                    from-primary/50
                    via-accent/30
                    to-transparent
                    opacity-80
                    blur-3xl
                    transition-all
                    duration-500
                    group-hover:scale-125
                    group-hover:opacity-100
                  "
                />


                <div
                  className="
                    relative
                    z-10
                    p-5
                    sm:p-6
                  "
                >

                  <div
                    className="
                      mb-4
                      flex
                      items-center
                      gap-4
                    "
                  >

                    <div
                      className="
                        flex
                        h-12
                        w-12
                        shrink-0
                        items-center
                        justify-center
                        rounded-2xl
                        bg-primary/20
                        text-primary
                      "
                    >
                      <Icon size={24} />
                    </div>


                    <h3
                      className="
                        text-xl
                        font-bold
                        sm:text-2xl
                      "
                    >
                      {skill.title}
                    </h3>

                  </div>



                  <p
                    className="
                      mb-5
                      text-sm
                      text-muted
                    "
                  >
                    {skill.description}
                  </p>



                  <div
                    className="
                      flex
                      flex-wrap
                      gap-2
                    "
                  >

                    {skill.technologies.map((technology) => (

                      <span
                        key={technology}
                        className="
                          rounded-full
                          border
                          border-white/10
                          bg-white/5
                          px-3
                          py-1
                          text-xs
                          text-white/90
                          backdrop-blur-sm
                          sm:text-sm
                        "
                      >
                        {technology}
                      </span>

                    ))}

                  </div>


                </div>


              </ShineBorder>

            )

          })}

        </div>


      </Container>

    </section>
  )
}