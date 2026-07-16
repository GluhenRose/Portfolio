import Container from "../components/ui/Container"

const skills = [
  {
    title: "Front-End",
    icon: "⚛",
    description: "Création d'interfaces modernes et interactives.",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
    ],
  },
  {
    title: "Styling",
    icon: "✦",
    description: "Design d'interfaces responsives et élégantes.",
    technologies: [
      "Tailwind CSS",
      "shadcn/ui",
      "Magic UI",
    ],
  },
  {
    title: "Outils",
    icon: "◈",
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
    icon: "◎",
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

          {skills.map((skill) => (

            <div
              key={skill.title}
              className="
                group
                rounded-3xl
                border
                border-white/10
                bg-secondary/40
                p-5
                backdrop-blur-md
                transition-all
                duration-300
                sm:p-6
                md:hover:-translate-y-2
                hover:border-primary/50
                hover:shadow-xl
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
                    text-xl
                  "
                >
                  {skill.icon}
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
                      transition
                      hover:bg-primary/20
                      sm:text-sm
                    "
                  >
                    {technology}
                  </span>

                ))}

              </div>


            </div>

          ))}

        </div>


      </Container>

    </section>
  )
}