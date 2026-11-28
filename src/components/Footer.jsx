import HandDrawnDivider from './HandDrawnDivider'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <HandDrawnDivider />
        <p className="footer__text">
          © {new Date().getFullYear()} bsom. All sketches reserved.
        </p>
      </div>
    </footer>
  )
}
