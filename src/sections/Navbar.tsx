import { useEffect, useState } from "react"

const links = [
  {
    name: "À propos",
    href: "#about",
    id: "about",
  },
  {
    name: "Compétences",
    href: "#skills",
    id: "skills",
  },
  {
    name: "Projets",
    href: "#projects",
    id: "projects",
  },
  {
    name: "Contact",
    href: "#contact",
    id: "contact",
  },
]


export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home")
  const [menuOpen, setMenuOpen] = useState(false)


  useEffect(() => {

    const handleScroll = () => {

      const sections = [
        {
          id: "home",
          element: document.getElementById("home"),
        },
        ...links.map((link) => ({
          id: link.id,
          element: document.getElementById(link.id),
        })),
      ].filter(
        (section) => section.element !== null
      )


      const scrollPosition = window.scrollY + 150


      let currentSection = "home"


      sections.forEach((section) => {

        if (
          section.element &&
          section.element.offsetTop <= scrollPosition
        ) {
          currentSection = section.id
        }

      })


      setActiveSection(currentSection)

    }


    window.addEventListener(
      "scroll",
      handleScroll
    )


    handleScroll()


    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      )
    }

  }, [])



  return (
    <nav
      aria-label="Navigation principale"
      className="
        fixed
        top-1
        left-1/2
        -translate-x-1/2
        z-50
        w-[90%]
        max-w-5xl
        rounded-2xl
        border
        border-white/10
        bg-secondary/60
        backdrop-blur-xl
        shadow-xl
      "
    >

      <div
        className="
          flex
          items-center
          justify-between
          px-6
          py-3
          text-foreground
        "
      >

        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className={`
            text-lg
            font-semibold
            tracking-wide
            transition
            ${
              activeSection === "home"
                ? "text-accent"
                : "text-warm hover:text-accent"
            }
          `}
        >
          Sarah Jacques
        </a>



        <div
          className="
            hidden
            md:flex
            items-center
            gap-2
            text-sm
          "
        >

          {links.map((link) => (

            <a
              key={link.id}
              href={link.href}
              className={`
                relative
                rounded-full
                px-4
                py-2
                transition-all
                duration-300
                ${
                  activeSection === link.id
                    ? "bg-primary text-foreground shadow-lg"
                    : "text-muted hover:bg-white/5 hover:text-foreground"
                }
              `}
            >

              {link.name}


              {activeSection === link.id && (
                <span
                  className="
                    absolute
                    bottom-1
                    left-1/2
                    h-1
                    w-1
                    -translate-x-1/2
                    rounded-full
                    bg-accent
                  "
                />
              )}

            </a>

          ))}

        </div>



        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            flex
            md:hidden
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-white/5
            text-warm
            transition
            hover:bg-white/10
          "
        >

          <span className="text-xl">
            {menuOpen ? "✕" : "☰"}
          </span>

        </button>

      </div>



      {menuOpen && (

        <div
          className="
            mx-4
            mb-4
            flex
            flex-col
            gap-2
            rounded-2xl
            border
            border-white/10
            bg-secondary/80
            p-3
            backdrop-blur-xl
            md:hidden
          "
        >

          {links.map((link) => (

            <a
              key={link.id}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`
                rounded-xl
                px-4
                py-3
                text-sm
                transition
                ${
                  activeSection === link.id
                    ? "bg-primary text-foreground"
                    : "text-muted hover:bg-white/5 hover:text-foreground"
                }
              `}
            >

              {link.name}

            </a>

          ))}

        </div>

      )}

    </nav>
  )
}