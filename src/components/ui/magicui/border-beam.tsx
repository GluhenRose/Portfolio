import { cn } from "../../../lib/utils"

type BorderBeamProps = {
  className?: string
}

export default function BorderBeam({
  className,
}: BorderBeamProps) {
  return (
    <div
      className={cn(
        `
        pointer-events-none
        absolute
        inset-0
        overflow-hidden
        rounded-3xl
        `,
        className
      )}
    >
      <div
        className="
          absolute
          -inset-[2px]
          rounded-3xl
          bg-gradient-to-r
          from-transparent
          via-accent/40
          to-transparent
          opacity-60
          animate-border-beam
        "
      />
    </div>
  )
}