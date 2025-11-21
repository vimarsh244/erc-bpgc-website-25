export function MechCorner({
  position = "top-left",
}: { position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const positionClasses = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 rotate-90",
    "bottom-left": "bottom-0 left-0 -rotate-90",
    "bottom-right": "bottom-0 right-0 rotate-180",
  }

  return (
    <svg
      className={`absolute ${positionClasses[position]} w-12 h-12 text-border pointer-events-none opacity-40`}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Corner bracket */}
      <path d="M0 12 L0 0 L12 0" stroke="currentColor" strokeWidth="2" />
      <path d="M4 12 L4 4 L12 4" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
