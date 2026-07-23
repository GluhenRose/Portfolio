import { Button } from "../components/ui/button"
import Container from "../components/ui/Container"
import GridPattern from "../components/ui/magicui/grid-patern"
import BorderBeam from "../components/ui/magicui/border-beam"

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        min-h-[85vh]
        flex
        items-center
        overflow-hidden
        bg-background
        pt-20
      "
    >

      <GridPattern className="z-0 opacity-70" />


      <div
        className="
          absolute
          z-0
          top-1/4
          left-1/3
          h-96
          w-96
          rounded-full
          bg-accent/20
          blur-3xl
        "
      />


      <Container className="relative z-10">

        <div
          className="
            relative
            flex
            flex-col
            items-center
            justify-between
            gap-12
            lg:flex-row
            lg:gap-16
          "
        >


          <div
            className="
              max-w-2xl
              text-center
              lg:text-left
            "
          >

            <span
              className="
                inline-flex
                rounded-full
                border
                border-primary/30
                bg-primary/10
                px-4
                py-1
                text-sm
                text-warm
                backdrop-blur-sm
              "
            >
              Disponible pour de nouveaux projets ✦
            </span>


            <h1
              className="
                mt-6
                text-5xl
                font-extrabold
                tracking-tight
                text-foreground
                sm:text-6xl
                lg:text-7xl
              "
            >
              Sarah Jacques
            </h1>


            <h2
              className="
                mt-4
                bg-gradient-to-r
                from-primary
                to-accent
                bg-clip-text
                text-3xl
                font-bold
                text-transparent
                sm:text-4xl
              "
            >
              Développeuse Front-End
            </h2>


            <p
              className="
                mt-6
                max-w-xl
                text-base
                leading-relaxed
                text-muted
                sm:text-lg
              "
            >
              Je crée des interfaces modernes, accessibles et élégantes
              avec React, TypeScript et les technologies du web actuel.
            </p>


            <div
              className="
                mt-8
                flex
                flex-col
                gap-4
                sm:flex-row
                sm:justify-center
                lg:justify-start
              "
            >

              <a href="#projects">

                <Button
                  className="
                    w-full
                    rounded-full
                    bg-primary
                    px-6
                    py-3
                    text-base
                    font-semibold
                    hover:bg-accent
                    sm:w-auto
                  "
                >
                  Découvrir mes projets →
                </Button>

              </a>


              <a href="#contact">

                <Button
                  variant="outline"
                  className="
                    w-full
                    rounded-full
                    border-primary/50
                    px-6
                    py-3
                    text-base
                    text-foreground
                    hover:bg-primary/10
                    sm:w-auto
                  "
                >
                  Me contacter
                </Button>

              </a>

            </div>


            <div
              className="
                relative
                mt-12
                flex
                items-center
                justify-center
                lg:hidden
              "
            >

              <div
                className="
                  absolute
                  h-64
                  w-64
                  rounded-full
                  bg-primary/20
                  blur-3xl
                "
              />


              <div
                className="
                  relative
                  w-full
                  max-w-sm
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-secondary/40
                  p-6
                  backdrop-blur-xl
                  shadow-2xl
                "
              >

                <BorderBeam />


                <div className="relative z-10">

                  <p
                    className="
                      text-sm
                      uppercase
                      tracking-widest
                      text-warm
                    "
                  >
                    Stack principale
                  </p>


                  <h3
                    className="
                      mt-3
                      text-3xl
                      font-bold
                      text-foreground
                    "
                  >
                    Creative UI
                  </h3>


                  <div
                    className="
                      mt-8
                      space-y-4
                    "
                  >

                    {[
                      "⚛ React",
                      "TS TypeScript",
                      "✦ Tailwind CSS",
                      "◈ UI Design",
                    ].map((skill) => (

                      <div
                        key={skill}
                        className="
                          rounded-xl
                          border
                          border-white/10
                          bg-white/5
                          px-4
                          py-3
                          text-muted
                          backdrop-blur-sm
                          transition
                          hover:bg-white/10
                        "
                      >
                        {skill}
                      </div>

                    ))}

                  </div>

                </div>

              </div>

            </div>


          </div>



          <div
            className="
              relative
              hidden
              items-center
              justify-center
              lg:flex
            "
          >

            <div
              className="
                absolute
                h-80
                w-80
                rounded-full
                bg-primary/20
                blur-3xl
              "
            />


            <div
              className="
                relative
                w-80
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-secondary/40
                p-8
                backdrop-blur-xl
                shadow-2xl
              "
            >

              <BorderBeam />


              <div className="relative z-10">

                <p
                  className="
                    text-sm
                    uppercase
                    tracking-widest
                    text-warm
                  "
                >
                  Stack principale
                </p>


                <h3
                  className="
                    mt-3
                    text-3xl
                    font-bold
                    text-foreground
                  "
                >
                  Creative UI
                </h3>


                <div
                  className="
                    mt-8
                    space-y-4
                  "
                >

                  {[
                    "⚛ React",
                    "TS TypeScript",
                    "✦ Tailwind CSS",
                    "◈ UI Design",
                  ].map((skill) => (

                    <div
                      key={skill}
                      className="
                        rounded-xl
                        border
                        border-white/10
                        bg-white/5
                        px-4
                        py-3
                        text-muted
                        backdrop-blur-sm
                        transition
                        hover:bg-white/10
                      "
                    >
                      {skill}
                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>


        </div>

      </Container>

    </section>
  )
}