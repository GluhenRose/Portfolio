import Container from "../components/ui/Container"

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 bg-secondary text-foreground"
    >

      <Container>

        <h2 className="text-4xl font-bold mb-8 text-warm">
          Contact
        </h2>


        <div>

          <p className="text-muted mb-6 leading-relaxed">
            Vous pouvez me contacter pour un projet, une opportunité ou simplement échanger.
          </p>


          <div className="flex flex-col gap-3">

            <a
              href="mailto:jacques.lautric.sarah@gmail.com"
              aria-label="Envoyer un email à Sarah Jacques"
              className="
                text-foreground
                transition
                hover:text-accent
              "
            >
              📧 jacques.lautric.sarah@gmail.com
            </a>


            <a
              href="https://github.com/GluhenRose"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Voir le profil GitHub de Sarah Jacques"
              className="
                text-foreground
                transition
                hover:text-accent
              "
            >
              💻 GitHub
            </a>


          </div>

        </div>

      </Container>

    </section>
  )
}