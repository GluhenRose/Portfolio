import Container from "../components/ui/Container"

export default function Footer() {
  return (
    <footer className="py-6 border-t border-primary bg-background text-center text-muted">

      <Container>

        <p>
          © {new Date().getFullYear()} Sarah Jacques — Développeuse Front-End
        </p>

      </Container>

    </footer>
  )
}