import { Col, Container, Row } from "react-bootstrap";
import {
  Html5Logo,
  Css3Logo,
  JavaScriptLogo,
  TypeScriptLogo,
  ReactLogo,
  NextJsLogo,
  ReduxLogo,
  FlutterLogo,
  MaterialUiLogo,
  AntDesignLogo,
  BootstrapLogo,
  JestLogo,
  PlaywrightLogo,
  GitLogo,
  GitHubLogo,
  VsCodeLogo,
  ViteLogo,
  ClaudeLogo,
  GeminiLogo,
  CursorLogo,
  OpenRouterLogo,
  HerdrLogo,
  AiLogo,
} from "@images";

import "./index.css";

// Grouped like the "Technical Skills" section of the resume.
// mono: true = a black logo, flipped to white in dark mode so it stays visible.
const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "HTML5", logo: Html5Logo },
      { name: "CSS3", logo: Css3Logo },
      { name: "JavaScript", logo: JavaScriptLogo },
      { name: "TypeScript", logo: TypeScriptLogo },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", logo: ReactLogo },
      { name: "Next.js", logo: NextJsLogo },
      { name: "Redux Toolkit", logo: ReduxLogo },
      { name: "React Native", logo: ReactLogo },
      { name: "Flutter", logo: FlutterLogo },
    ],
  },
  {
    title: "UI Libraries",
    skills: [
      { name: "Material UI", logo: MaterialUiLogo },
      { name: "Ant Design", logo: AntDesignLogo },
      { name: "Bootstrap", logo: BootstrapLogo },
    ],
  },
  {
    title: "Testing & Tools",
    skills: [
      { name: "Jest", logo: JestLogo },
      { name: "Playwright", logo: PlaywrightLogo },
      { name: "Git", logo: GitLogo },
      { name: "GitHub", logo: GitHubLogo, mono: true },
      { name: "VS Code", logo: VsCodeLogo },
      { name: "Vite", logo: ViteLogo },
    ],
  },
  {
    title: "AI Development",
    skills: [
      { name: "Claude Code", logo: ClaudeLogo },
      { name: "Gemini", logo: GeminiLogo },
      { name: "Cursor", logo: CursorLogo, mono: true },
      { name: "OpenRouter", logo: OpenRouterLogo, mono: true },
      { name: "herdr", logo: HerdrLogo, rounded: true },
      { name: "AI Agents", logo: AiLogo },
    ],
  },
];

// Skills from the resume that have no logo: shown as small text tags
const extraSkills = [
  "REST APIs",
  "Keycloak auth",
  "Context API & custom hooks",
  "React.memo / useMemo / useCallback",
  "Lazy loading & code splitting",
  "Responsive design",
  "Prompt engineering",
  "Salesforce",
];

const SkillCard = ({ skill }) => (
  <div className="skill-card d-flex align-items-center gap-3 h-100 px-3 py-3">
    {/* alt="" because the name is written right next to the logo */}
    <img
      className={`skill-logo${skill.mono ? " skill-logo-mono" : ""}${
        skill.rounded ? " rounded-1" : ""
      }`}
      src={skill.logo}
      alt=""
    />
    <span className="skill-name small fw-medium">{skill.name}</span>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="skills-section border-bottom">
      <Container className="skills-container">
        <Row className="gy-3 mb-5 text-center text-md-start">
          <Col md={7}>
            <span className="skills-eyebrow small fw-medium text-uppercase">
              Skills
            </span>
            <h2 className="skills-heading fw-semibold mt-2 mb-0">
              Technologies I work with
            </h2>
          </Col>
          <Col md={5} className="d-flex align-items-end">
            <p className="skills-muted lh-lg mb-0">
              I'm comfortable working across the frontend stack and always
              eager to learn more.
            </p>
          </Col>
        </Row>

        {skillGroups.map((group) => (
          <Row key={group.title} className="gy-2 mb-4 text-start">
            {/* Group name on the left on desktop, above the cards on smaller screens */}
            <Col lg={2} className="d-flex align-items-center">
              <h3 className="skills-group-title small fw-semibold text-uppercase mb-0">
                {group.title}
              </h3>
            </Col>
            <Col lg={10}>
              {/* 2 per row on phones, 3 on tablets, 5 on desktop */}
              <Row xs={2} md={3} lg={5} className="g-3">
                {group.skills.map((skill) => (
                  <Col key={skill.name}>
                    <SkillCard skill={skill} />
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        ))}

        <div className="d-flex flex-wrap justify-content-center justify-content-md-start align-items-center gap-2 mt-5">
          <span className="skills-muted small me-1">Also experienced with:</span>
          {extraSkills.map((name) => (
            <span key={name} className="skill-tag small">
              {name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
