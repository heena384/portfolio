import { useEffect, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import "./index.css";
import { DownloadIcon, MoonIcon, SunIcon } from "@images";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [active, setActive] = useState("#home");

  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const isDark = theme === "dark";

  return (
    <Navbar as="header" expand="lg" className="site-header" collapseOnSelect>
      <Container className="header-container">
        <Navbar.Brand href="#home" className="brand">
          Heena<span>.</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />

        <Navbar.Collapse id="main-nav">
          <Nav
            as="nav"
            className="mx-auto main-nav"
            activeKey={active}
            onSelect={(key) => setActive(key)}
          >
            {links.map((link) => (
              <Nav.Link key={link.href} href={link.href} eventKey={link.href}>
                {link.label}
              </Nav.Link>
            ))}
          </Nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <MoonIcon aria-hidden="true" /> : <SunIcon aria-hidden="true" />}
            </button>

            <a href="/resume.pdf" download className="resume-btn">
              Resume
              <DownloadIcon aria-hidden="true" />
            </a>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
