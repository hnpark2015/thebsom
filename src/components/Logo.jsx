import './Logo.css'

export default function Logo({ size = 'md', className = '' }) {
  return (
    <span className={`logo logo--${size} ${className}`}>
      <span className="logo__the">the</span>bsom<span className="logo__dot">.</span>
    </span>
  )
}
