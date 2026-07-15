import { Button } from "../components/ui/button"
import Container from "../components/ui/Container"

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center bg-background"
    >
      <Container>
        <div className="flex items-center justify-between gap-10">

          <div className="max-w-xl">

            <h1 className="text-6xl font-bold tracking-tight text-foreground">
              Sarah Jacques
            </h1>

            <h2 className="text-3xl mt-4 text-accent">
              Développeuse Front-End
            </h2>

            <p className="mt-6 text-lg text-muted leading-relaxed">
              Créer, imaginer, donner vie à des interfaces modernes,
              accessibles et élégantes.
            </p>


            <div className="mt-8 flex gap-4">

              <a href="#projects">
                <Button className="bg-primary hover:bg-accent">
                  Découvrir mes projets
                </Button>
              </a>


              <a href="#contact">
                <Button
                  variant="outline"
                  className="border-primary text-foreground"
                >
                  Me contacter
                </Button>
              </a>

            </div>

          </div>



          <div className="hidden lg:flex w-1/3 justify-center relative">

            <div
              className="
                absolute
                w-72
                h-72
                bg-accent/20
                rounded-full
                blur-3xl
              "
            />


            <div
              className="
                relative
                w-72
                rounded-2xl
                border
                border-primary/40
                bg-secondary/60
                p-6
                shadow-xl
              "
            >

              <p className="text-accent text-sm mb-4">
                Front-End Developer
              </p>


              <h3 className="text-2xl font-semibold text-foreground mb-6">
                Creative UI
              </h3>


              <div className="space-y-4 text-muted">

                <div className="space-y-2">
                  <p>⚛ React</p>
                  <p>◈ TypeScript</p>
                  <p>✦ Tailwind CSS</p>
                  <p>◌ UI Design</p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  )
}