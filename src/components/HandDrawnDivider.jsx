import './HandDrawnDivider.css'

export default function HandDrawnDivider({ className = '' }) {
  return (
    <svg
      className={`hand-divider ${className}`}
      viewBox="0 0 600 24"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="hand-divider__line hand-divider__line--1"
        d="M2,14 C60,4 110,20 160,10 C210,0 260,18 310,9 C360,1 410,17 460,10 C510,3 550,15 598,9"
      />
      <path
        className="hand-divider__line hand-divider__line--2"
        d="M2,11 C55,19 115,3 165,13 C215,22 265,5 315,12 C365,19 415,2 465,12 C515,21 555,6 598,13"
      />
    </svg>
  )
}
