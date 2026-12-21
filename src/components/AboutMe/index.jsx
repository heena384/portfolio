import { Card, Col, Container, Image, Row } from "react-bootstrap";

import "./index.css";
import { AboutImage, CodeIcon, SparklesIcon, UsersIcon } from "@images";

const qualities = [
  {
    icon: <SparklesIcon aria-hidden="true" />,
    title: "AI-Assisted Builder",
    text: "I use AI tools to prototype and ship faster, without cutting corners.",
  },
  {
    icon: <CodeIcon aria-hidden="true" />,
    title: "Clean Code",
    text: "Whether I or an AI wrote the first draft, I review and refine every line.",
  },
  {
    icon: <UsersIcon aria-hidden="true" />,
    title: "Always Learning",
    text: "Exploring LLMs, prompt design and AI-powered features as the field evolves.",
  },
];

const AboutMe = () => {
  return (
    <section id="about" className="about-section border-bottom">
      <Container className="about-container">
        <Row className="align-items-stretch gy-5">
          <Col lg={3} className="d-none d-lg-block">
            {/* Wrapper fills the column; the absolute image fills the wrapper
                without adding its own height, so the text column sets the height */}
            <div className="position-relative h-100">
              <Image
                src={AboutImage}
                alt="Dimly lit desk with a lamp and a plant"
                className="about-image position-absolute top-0 start-0 w-100 h-100"
              />
            </div>
          </Col>

          <Col lg={9} className="text-center text-lg-start">
            <Row className="gy-4 mb-4">
              <Col md={7}>
                <span className="about-eyebrow small fw-medium text-uppercase">
                  About Me
                </span>
                <h2 className="about-heading fw-semibold mt-2 mb-0">
                  Building smarter web apps, with AI as my co-pilot.
                </h2>
              </Col>
              <Col md={5} className="d-flex align-items-center">
                <p className="about-muted lh-lg mb-0">
                  I'm a software developer who pairs solid web fundamentals
                  with modern AI tools. AI helps me move from idea to working
                  product faster, while I focus on what matters most: clear,
                  reliable and genuinely useful experiences for people.
                </p>
              </Col>
            </Row>

            <Row xs={1} md={3} className="g-3">
              {qualities.map(({ icon, title, text }) => (
                <Col key={title}>
                  <Card className="about-card h-100 text-start">
                    <Card.Body className="p-3">
                      <span className="about-icon d-inline-flex mb-3">
                        {icon}
                      </span>
                      <Card.Title as="h3" className="about-card-title fw-semibold mb-1">
                        {title}
                      </Card.Title>
                      <Card.Text className="about-muted small mb-0">
                        {text}
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutMe;
