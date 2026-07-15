export default function Navbar() {
  return (
    <nav aria-label="Navigation principale" className="fixed top-0 left-0 w-full bg-black/60 backdrop-blur border-b border-[#7A1E3A] z-50">
      <div className="flex justify-between items-center px-10 py-4 text-[#F5F3EF]">
        <a  href="#home" className="font-bold">Sarah Jacques</a>

        <div className="flex gap-6 text-sm">
          <a href="#about" className="hover:text-[#E8DCCB]">À propos</a>
          <a href="#skills" className="hover:text-[#E8DCCB]">Compétences</a>
          <a href="#projects" className="hover:text-[#E8DCCB]">Projets</a>
          <a href="#contact" className="hover:text-[#E8DCCB]">Contact</a>
        </div>
      </div>
    </nav>
  )
}