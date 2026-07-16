import Container from "../components/ui/Container"

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        py-24
        bg-background
        text-foreground
      "
    >

      <Container>

        <div
          className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-secondary/40
            p-8
            backdrop-blur-md
            shadow-xl
          "
        >

          <div
            className="
              absolute
              -right-20
              -top-20
              h-64
              w-64
              rounded-full
              bg-accent/20
              blur-3xl
            "
          />


          <div
            className="
              relative
              max-w-2xl
            "
          >

            <h2
              className="
                text-4xl
                font-bold
                text-warm
              "
            >
              Contact
            </h2>


            <p
              className="
                mt-6
                text-lg
                leading-relaxed
                text-muted
              "
            >
              Vous souhaitez échanger autour d’un projet, d’une opportunité
              ou simplement discuter développement web ?
              Je serais ravie de découvrir votre idée.
            </p>



            <div
              className="
                mt-8
                flex
                flex-col
                gap-4
                sm:flex-row
              "
            >

              <a
                href="mailto:jacques.lautric.sarah@gmail.com"
                aria-label="Envoyer un email à Sarah Jacques"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  bg-primary
                  px-6
                  py-3
                  font-medium
                  transition
                  hover:bg-accent
                "
              >
                Envoyer un email
              </a>



              <a
                href="https://github.com/GluhenRose"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Voir le profil GitHub de Sarah Jacques"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  px-6
                  py-3
                  text-muted
                  transition
                  hover:bg-white/10
                  hover:text-foreground
                "
              >
                Voir mon GitHub
              </a>

            </div>



            <div
              className="
                mt-10
                h-px
                w-full
                bg-gradient-to-r
                from-transparent
                via-primary
                to-transparent
              "
            />


            <p
              className="
                mt-6
                text-sm
                text-muted
              "
            >
              Basée en France · Disponible pour des projets Front-End
            </p>


          </div>


        </div>


      </Container>

    </section>
  )
}