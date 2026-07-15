import Container from "../components/ui/Container"

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-background text-foreground"
    >

      <Container>

        <h2 className="text-4xl font-bold mb-12 text-warm">
          Compétences
        </h2>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


          <div className="p-6 rounded-xl border border-primary bg-secondary">

            <h3 className="text-xl font-semibold mb-3 text-foreground">
              Front-End
            </h3>

            <div className="flex flex-wrap gap-2">

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                React
              </span>

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                TypeScript
              </span>

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                JavaScript
              </span>

            </div>

          </div>



          <div className="p-6 rounded-xl border border-primary bg-secondary">

            <h3 className="text-xl font-semibold mb-3 text-foreground">
              Styling
            </h3>

            <div className="flex flex-wrap gap-2">

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                Tailwind CSS
              </span>

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                shadcn/ui
              </span>

            </div>

          </div>



          <div className="p-6 rounded-xl border border-primary bg-secondary">

            <h3 className="text-xl font-semibold mb-3 text-foreground">
              Outils
            </h3>

            <div className="flex flex-wrap gap-2">

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                Git
              </span>

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                GitHub
              </span>

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                Vite
              </span>

            </div>

          </div>



          <div className="p-6 rounded-xl border border-primary bg-secondary">

            <h3 className="text-xl font-semibold mb-3 text-foreground">
              UX
            </h3>

            <div className="flex flex-wrap gap-2">

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                Responsive
              </span>

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                SEO
              </span>

              <span className="px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm">
                Accessibilité
              </span>

            </div>

          </div>


        </div>

      </Container>

    </section>
  )
}