import Container from "../components/ui/Container"

const values = [
  {
    title: "Créativité",
    text: "Imaginer des interfaces qui allient esthétique et simplicité.",
  },
  {
    title: "Accessibilité",
    text: "Créer des expériences utilisables par tous les utilisateurs.",
  },
  {
    title: "Qualité",
    text: "Porter attention aux détails, aux performances et à la maintenabilité.",
  },
]


export default function About() {
  return (
    <section
      id="about"
      className="
        bg-background
        pb-16
        pt-16
        text-foreground
        sm:pt-20
        sm:pb-20
      "
    >

      <Container>

        <div
          className="
            grid
            grid-cols-1
            items-start
            gap-10
            lg:grid-cols-3
          "
        >

          <div
            className="
              lg:col-span-2
            "
          >

            <h2
              className="
                text-3xl
                font-bold
                text-warm
                sm:text-4xl
              "
            >
              À propos
            </h2>


            <div
              className="
                mt-6
                space-y-5
                sm:mt-8
                sm:space-y-6
              "
            >

              <p
                className="
                  text-base
                  leading-relaxed
                  text-muted
                  sm:text-lg
                "
              >
                Après une reconversion dans le développement web, j’ai découvert
                une véritable passion pour la création d’interfaces.
                Ce que j’aime dans ce métier, c’est transformer une idée en une
                expérience concrète, où chaque détail compte autant que la
                fonctionnalité.
              </p>


              <p
                className="
                  text-base
                  leading-relaxed
                  text-muted
                  sm:text-lg
                "
              >
                Curieuse et persévérante, j’aime explorer de nouvelles façons
                de concevoir des interfaces plus simples, plus belles et plus
                intuitives.
                J’accorde une attention particulière à l’esthétique, à
                l’accessibilité et à l’expérience utilisateur.
              </p>


              <p
                className="
                  text-base
                  leading-relaxed
                  text-muted
                  sm:text-lg
                "
              >
                Aujourd’hui, je développe principalement avec React et
                TypeScript, tout en continuant à approfondir mes compétences
                en design d’interface et en optimisation front-end.
              </p>

            </div>



            <div
              className="
                relative
                mt-8
                h-16
                w-full
                max-w-2xl
                overflow-hidden
                sm:mt-10
                sm:h-20
              "
            >

              <div
                className="
                  absolute
                  left-0
                  top-4
                  h-px
                  w-full
                  bg-white/10
                "
              >

                <div
                  className="
                    h-full
                    w-32
                    bg-gradient-to-r
                    from-transparent
                    via-primary
                    to-transparent
                    animate-slide
                  "
                />

              </div>


              <div
                className="
                  absolute
                  left-10
                  top-10
                  h-px
                  w-[90%]
                  bg-white/10
                "
              >

                <div
                  className="
                    h-full
                    w-24
                    bg-gradient-to-r
                    from-transparent
                    via-accent
                    to-transparent
                    animate-slide
                  "
                />

              </div>


              <div
                className="
                  absolute
                  left-0
                  top-16
                  h-px
                  w-full
                  bg-white/10
                "
              >

                <div
                  className="
                    h-full
                    w-40
                    bg-gradient-to-r
                    from-transparent
                    via-primary
                    to-transparent
                    animate-slide
                  "
                />

              </div>

            </div>


          </div>




          <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-secondary/40
              p-5
              backdrop-blur-md
              shadow-xl
              sm:p-6
            "
          >

            <p
              className="
                text-sm
                uppercase
                tracking-widest
                text-warm
              "
            >
              Ma vision
            </p>


            <h3
              className="
                mt-3
                text-xl
                font-bold
                sm:text-2xl
              "
            >
              Développer avec intention
            </h3>



            <div
              className="
                mt-6
                space-y-4
                sm:mt-8
                sm:space-y-5
              "
            >

              {values.map((value) => (

                <div
                  key={value.title}
                  className="
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    p-4
                    transition
                    hover:bg-white/10
                  "
                >

                  <h4
                    className="
                      font-semibold
                    "
                  >
                    {value.title}
                  </h4>


                  <p
                    className="
                      mt-2
                      text-sm
                      text-muted
                    "
                  >
                    {value.text}
                  </p>

                </div>

              ))}

            </div>


          </div>


        </div>


      </Container>

    </section>
  )
}