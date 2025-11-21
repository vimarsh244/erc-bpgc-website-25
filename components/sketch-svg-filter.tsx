export function SketchSVGFilter() {
  return (
    <svg className="absolute w-0 h-0">
      <defs>
        <filter id="sketch-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
        </filter>
      </defs>
    </svg>
  )
}
