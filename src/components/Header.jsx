import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          <Logo size="sm" />
        </Link>
        <nav className="header__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `header__link${isActive ? ' is-active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `header__link${isActive ? ' is-active' : ''}`
            }
          >
            About
          </NavLink>
          {/* 쇼핑몰 확장 시: <NavLink to="/shop" className="header__link">Shop</NavLink> */}
        </nav>
      </div>
    </header>
  )
}
