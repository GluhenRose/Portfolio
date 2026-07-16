import Container from "../components/ui/Container"

export default function Footer() {
  return (
    <footer
      className="
        border-t
        border-white/10
        bg-background
        text-muted
      "
    >

      <Container>

        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-6
            py-8
            md:flex-row
          "
        >

          <div
            className="
              text-center
              md:text-left
            "
          >

            <p
              className="
                text-lg
                font-semibold
                text-warm
              "
            >
              Sarah Jacques
            </p>


            <p
              className="
                mt-1
                text-sm
              "
            >
              Développeuse Front-End
            </p>

          </div>



          <a
            href="#home"
            className="
              rounded-full
              bg-primary
              px-5
              py-2
              text-sm
              text-foreground
              transition
              hover:bg-accent
            "
          >
            Retour en haut ↑
          </a>

        </div>



        <div
          className="
            border-t
            border-white/10
            py-4
            text-center
            text-sm
          "
        >
          © {new Date().getFullYear()} Sarah Jacques — Tous droits réservés
        </div>


      </Container>

    </footer>
  )
}