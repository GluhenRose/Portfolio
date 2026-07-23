import { cn } from "../../../lib/utils"

type ShineBorderProps = {
  className?: string
  children: React.ReactNode
}

export default function ShineBorder({
  className,
  children,
}: ShineBorderProps) {
  return (
    <div
      className={cn(
        `
        group
        relative
        overflow-hidden
        rounded-3xl
        `,
        className
      )}
    >

      {/* Reflet lumineux */}
      <div
        className="
          pointer-events-none
          absolute
          -inset-px
          rounded-3xl
          bg-gradient-to-br
          from-accent/0
          via-accent/30
          to-primary/0
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />


      {/* Contenu */}
      <div
        className="
          relative
          z-10
          rounded-3xl
        "
      >
        {children}
      </div>

    </div>
  )
}