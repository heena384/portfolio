import { Button, Col, Container, Image, Row, Stack } from "react-bootstrap";

import "./index.css";
import {
  GitHubIcon,
  HeroImage,
  LinkedInIcon,
  MailIcon,
} from "@images";

const socials = [
  {
    href: "https://github.com/heena384",
    icon: <GitHubIcon aria-hidden="true" />,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/heena-kausar-sayed-a114541a0",
    icon: <LinkedInIcon aria-hidden="true" />,
    label: "LinkedIn",
  },
  {
    href: "mailto:heenasayed384@gmail.com",
    icon: <MailIcon aria-hidden="true" />,
    label: "Email",
  },
];

const HeroBanner = () => {
  return (
    <section id="home" className="hero-banner border-bottom">
      <Container className="hero-container">
        <Row className="align-items-center gy-5">
          <Col lg={6} className="text-center text-lg-start py-lg-5">
            <span className="hero-eyebrow small fw-medium text-uppercase">
              Hello, I'm
            </span>
            <h1 className="hero-name fw-bold mt-2 mb-1">
              Heena <span className="hero-accent">Sayed</span>
            </h1>
            <p className="hero-accent fs-2 fw-normal mb-3">
              Software Developer
            </p>
            <p className="hero-muted fs-6 lh-lg mb-4 mx-auto mx-lg-0 hero-description">
              I build clean, responsive and user-friendly web experiences. I
              enjoy turning ideas into elegant interfaces and learning new
              technologies along the way.
            </p>

            <Stack
              direction="horizontal"
              gap={3}
              className="flex-wrap justify-content-center justify-content-lg-start mb-4"
            >
              <Button
                href="#projects"
                className="hero-btn hero-btn-primary fw-semibold"
              >
                View My Work →
              </Button>
              <Button
                href="#contact"
                className="hero-btn hero-btn-outline fw-semibold"
              >
                Contact Me
              </Button>
            </Stack>

            <Stack
              direction="horizontal"
              gap={4}
              className="justify-content-center justify-content-lg-start"
            >
              {socials.map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="hero-social d-inline-flex"
                >
                  {icon}
                </a>
              ))}
            </Stack>
          </Col>

          <Col lg={6} className="px-0 px-lg-2">
            <Image
              src={HeroImage}
              alt="Developer workspace with laptop"
              fluid
              className="hero-image w-100"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroBanner;
