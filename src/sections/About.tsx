import Container from "../components/ui/Container"

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-background text-foreground"
    >
      <Container>

        <div className="max-w-3xl">

          <h2 className="text-4xl font-bold mb-6 text-warm">
            À propos
          </h2>


          <p className="text-lg leading-relaxed text-muted mb-6">
            Après une reconversion dans le développement web, j’ai découvert
            une véritable passion pour la création d’interfaces.
            Ce que j’aime dans ce métier, c’est transformer une idée en une
            expérience concrète, où chaque détail compte autant que la
            fonctionnalité.
          </p>


          <p className="text-lg leading-relaxed text-muted mb-6">
            Curieuse et persévérante, j’aime explorer de nouvelles façons de
            concevoir des interfaces plus simples, plus belles et plus
            intuitives.
            J’accorde une attention particulière à l’esthétique, à
            l’accessibilité et à l’expérience utilisateur.
          </p>


          <p className="text-lg leading-relaxed text-muted mb-6">
            Aujourd’hui, je développe principalement avec React et TypeScript,
            tout en continuant à approfondir mes compétences en design
            d’interface et en optimisation front-end.
          </p>

        </div>

      </Container>
    </section>
  )
}