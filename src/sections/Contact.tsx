import Container from "../components/ui/Container"

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        bg-background
        py-16
        text-foreground
        sm:py-24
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
            p-5
            backdrop-blur-md
            shadow-xl
            sm:p-8
          "
        >

          <div
            className="
              absolute
              -right-24
              -top-24
              h-56
              w-56
              rounded-full
              bg-accent/20
              blur-3xl
              sm:h-64
              sm:w-64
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
                text-3xl
                font-bold
                text-warm
                sm:text-4xl
              "
            >
              Contact
            </h2>


            <p
              className="
                mt-5
                text-base
                leading-relaxed
                text-muted
                sm:mt-6
                sm:text-lg
              "
            >
              Vous souhaitez échanger autour d’un projet, d’une opportunité
              ou simplement discuter développement web ?
              Je serais ravie de découvrir votre idée.
            </p>



            <div
              className="
                mt-7
                flex
                flex-col
                gap-3
                sm:mt-8
                sm:flex-row
                sm:gap-4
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
                  transition-all
                  duration-300
                  hover:scale-105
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
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:bg-white/10
                  hover:text-foreground
                "
              >
                Voir mon GitHub
              </a>

            </div>



            <div
              className="
                mt-8
                h-px
                w-full
                bg-gradient-to-r
                from-transparent
                via-primary
                to-transparent
                sm:mt-10
              "
            />


            <p
              className="
                mt-5
                text-sm
                text-muted
                sm:mt-6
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