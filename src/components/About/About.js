import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import aboutImg from "../../Assets/about.png";
import heroImg from "../../Assets/home-main.svg";
import Toolstack from "./Toolstack";
import { AiOutlineArrowRight } from "react-icons/ai";

const pillars = [
  {
    title: "Design-driven",
    text: "I like pages that feel intentional, with strong spacing, clean hierarchy, and a clear story.",
  },
  {
    title: "Product-minded",
    text: "I think about the user path, the useful details, and the small friction points that are easy to miss.",
  },
  {
    title: "Technically flexible",
    text: "I move between frontend, backend, Android, and tooling depending on what the project needs.",
  },
];

const nowItems = [
  "Refining my React and Android workflow with cleaner architecture patterns.",
  "Building portfolio-style interfaces that feel more editorial and less generic.",
  "Exploring product storytelling through motion, layout rhythm, and imagery.",
];

function About() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row className="about-hero-row" style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            className="about-hero-copy"
          >
            <p className="about-section-kicker">About</p>
            <h1 className="about-main-heading">
              Know Who <strong className="purple">I'M</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col
            md={5}
            className="about-hero-visual about-img"
          >
            <div className="about-image-stack">
              <img src={aboutImg} alt="about" className="img-fluid about-hero-image about-image-primary" />
              <div className="about-image-overlay">
                <span className="about-overlay-label">Currently building</span>
                <h3>Clear, visual, and functional digital experiences.</h3>
                <p>
                  I like creating work that feels polished enough to present and
                  practical enough to ship.
                </p>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="about-pillar-row">
          {pillars.map((pillar) => (
            <Col md={4} key={pillar.title} className="about-pillar-col">
              <div className="about-pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </div>
            </Col>
          ))}
        </Row>

        <Row className="about-deep-dive-row align-items-center">
          <Col md={6} className="about-deep-copy">
            <p className="about-section-kicker">What I focus on</p>
            <h2 className="about-subheading">
              I like to build <span className="purple">longer-lasting</span> work.
            </h2>
            <p className="about-long-copy">
              My strongest interest is turning ideas into interfaces that feel
              useful, readable, and memorable. That usually means shaping a solid
              layout first, then layering in motion, typography, and small visual
              details that make the page feel finished.
            </p>
            <p className="about-long-copy">
              I enjoy balancing clean code with visual polish. Some days that
              means tightening a React screen; other days it means sketching the
              structure for an app, refining the spacing between sections, or
              tuning a page so the content feels easier to scan.
            </p>
            <div className="about-inline-actions">
              <Button as={Link} to="/project" className="about-primary-btn">
                See Projects <AiOutlineArrowRight />
              </Button>
              <Button as={Link} to="/resume" variant="outline-light" className="about-secondary-btn">
                View Resume
              </Button>
            </div>
          </Col>

          <Col md={6} className="about-deep-visual">
            <div className="about-now-card">
              <img src={heroImg} alt="portfolio illustration" className="img-fluid about-now-image" />
              <div className="about-now-body">
                <span className="about-overlay-label">Right now</span>
                <ul className="about-now-list">
                  {nowItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="about-values-row">
          <Col md={12}>
            <h2 className="about-subheading">
              A few things that shape how I work
            </h2>
          </Col>
          <Col md={4} className="about-value-col">
            <div className="about-value-card">
              <span className="about-value-number">01</span>
              <h3>Curiosity</h3>
              <p>
                I like asking how a screen behaves, why a layout works, and what
                would make the experience feel smoother.
              </p>
            </div>
          </Col>
          <Col md={4} className="about-value-col">
            <div className="about-value-card">
              <span className="about-value-number">02</span>
              <h3>Consistency</h3>
              <p>
                I pay attention to spacing, typography, and patterns so the page
                feels coherent instead of patched together.
              </p>
            </div>
          </Col>
          <Col md={4} className="about-value-col">
            <div className="about-value-card">
              <span className="about-value-number">03</span>
              <h3>Iteration</h3>
              <p>
                I prefer improving a good idea in layers rather than forcing a
                final version too early.
              </p>
            </div>
          </Col>
        </Row>

        <h1 className="project-heading">
          Professional <strong className="purple">Skillset </strong>
        </h1>

        <Techstack />

        <h1 className="project-heading">
          <strong className="purple">Tools</strong> I use
        </h1>
        <Toolstack />

        <Github />
      </Container>
    </Container>
  );
}

export default About;
