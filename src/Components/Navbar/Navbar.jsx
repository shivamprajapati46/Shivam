import { useEffect, useState } from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import menu_open from "../../assets/menu_open.svg";
import menu_close from "../../assets/menu_close.svg";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home", offset: 0 },
  { id: "about", label: "About", offset: 72 },
  { id: "experience", label: "Experience", offset: 72 },
  { id: "work", label: "Projects", offset: 72 },
  { id: "contact", label: "Contact", offset: 72 },
];

function Navbar() {
  const [activeMenu, setActiveMenu] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveMenu(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setActiveMenu(id);
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Main navigation">
        <AnchorLink
          href="#home"
          className="nav-brand"
          onClick={() => handleNavClick("home")}
        >
          Shivam<span className="brand-dot">.</span>
        </AnchorLink>

        {isMenuOpen && (
          <div
            className="nav-backdrop"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        <ul className={`nav-menu ${isMenuOpen ? "is-open" : ""}`}>
          <li className="nav-mob-close-row">
            <button
              type="button"
              className="nav-mob-close"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <img src={menu_close} alt="" />
            </button>
          </li>

          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <AnchorLink
                className={`anchor-link ${activeMenu === item.id ? "is-active" : ""}`}
                offset={item.offset}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </AnchorLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="nav-mob-open"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
        >
          <img src={menu_open} alt="" />
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
