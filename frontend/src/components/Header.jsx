import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import logoMark from "../assets/images/logo.svg";
import { useAuth } from "../context/authContextValue";
import ThemeToggle from "./ThemeToggle";

/** Public site links used by the header navigation. */
const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Me" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/references", label: "References" },
  { to: "/contact", label: "Contact" },
];

/**
 * I used a Sticky site header with logo, page links, and contact CTA.
 * Menu open state is tied to the current path so route changes close it
 * without an effect. Admin links only appear once signed in.
 */
function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, signOut } = useAuth();
  const [menuOpenOnPath, setMenuOpenOnPath] = useState(null);
  const isMenuOpen = menuOpenOnPath === location.pathname;

  function handleToggleMenu() {
    setMenuOpenOnPath((previousPath) =>
      previousPath === location.pathname ? null : location.pathname
    );
  }

  function handleCloseMenu() {
    setMenuOpenOnPath(null);
  }

  function handleSignOut() {
    signOut();
    handleCloseMenu();
    navigate("/");
  }

  return (
    <header className={`site-header${isMenuOpen ? " is-menu-open" : ""}`}>
      <nav className="nav-bar" aria-label="Primary">
        <Link className="brand-link" to="/" onClick={handleCloseMenu}>
          <img
            className="brand-logo"
            src={logoMark}
            width="36"
            height="36"
            alt="KI custom logo"
          />
          <span className="brand-meta">
            <span className="brand-wordmark">Kingsley Ihekwaba</span>
            <span className="brand-status">
              {isAuthenticated ? "Signed in" : "Available for work"}
            </span>
          </span>
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-nav"
          onClick={handleToggleMenu}
        >
          Menu
        </button>

        <ul
          className={`nav-list${isMenuOpen ? " is-open" : ""}`}
          id="primary-nav"
        >
          {NAV_ITEMS.map((navItem) => (
            <li key={navItem.to}>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link is-active" : "nav-link"
                }
                to={navItem.to}
                end={navItem.end}
                onClick={handleCloseMenu}
              >
                {navItem.label}
              </NavLink>
            </li>
          ))}

          {isAuthenticated ? (
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link is-active" : "nav-link"
                }
                to="/admin"
                onClick={handleCloseMenu}
              >
                Admin Dashboard
              </NavLink>
            </li>
          ) : null}

          <li>
            <ThemeToggle />
          </li>

          <li>
            {isAuthenticated ? (
              <button
                className="nav-icon-button"
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                title="Sign out"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            ) : (
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link is-active" : "nav-link"
                }
                to="/signin"
                onClick={handleCloseMenu}
              >
                Sign in
              </NavLink>
            )}
          </li>

        </ul>

        <Link className="nav-cta" to="/contact" onClick={handleCloseMenu}>
          Book A Call ↗
        </Link>
      </nav>
    </header>
  );
}

export default Header;
