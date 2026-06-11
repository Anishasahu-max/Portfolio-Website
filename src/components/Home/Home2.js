import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import { AiFillGithub, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { MdAutoAwesome, MdPhoneIphone, MdOutlineWeb } from "react-icons/md";
import introImage from "../../Assets/about.png";
import secondImage from "../../Assets/home-main.svg";
import chatify from "../../Assets/Projects/chatify.png";
import blog from "../../Assets/Projects/blog.png";
import editor from "../../Assets/Projects/codeEditor.png";

const highlights = [
  {
    icon: <MdOutlineWeb />,
    title: "Web experiences",
    text: "Responsive React interfaces with strong hierarchy, motion, and clarity.",
  },
  {
    icon: <MdPhoneIphone />,
    title: "Android builds",
    text: "Kotlin-first app ideas with clean state handling and practical UI flows.",
  },
  {
    icon: <MdAutoAwesome />,
    title: "Product thinking",
    text: "Small details, faster feedback, and polished UI that feels intentional.",
  },
];

const featuredProjects = [
  {
    image: chatify,
    title: "ReelView",
    text: "A movie browsing and review app built with Kotlin Multiplatform and Compose.",
    tags: ["Kotlin", "Compose", "TMDB API"],
  },
  {
    image: blog,
    title: "Flipkart Clone",
    text: "A commerce-style system with auth, admin tooling, media uploads, and payments.",
    tags: ["Node.js", "JWT", "Cloudinary"],
  },
  {
    image: editor,
    title: "FoodLoop",
    text: "A food waste reduction platform with multiple user roles and database-driven flows.",
    tags: ["Java", "MySQL", "Maven"],
  },
];

const focusPoints = [
  "Building interfaces that stay readable on mobile and desktop.",
  "Keeping products practical with a clean structure and fast load feel.",
  "Combining visual storytelling with useful engineering details.",
];

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center home-intro-row">
          <Col md={7} className="home-about-description home-spotlight-copy">
            <p className="home-section-kicker">About me</p>
            <h1 className="home-section-title">
              LET ME <span className="purple">INTRODUCE</span> MYSELF
            </h1>
            <p className="home-about-body">
              I build thoughtful digital products with a strong visual voice.
              My work moves between React, Node.js, and Android, with a focus on
              making the experience feel polished, useful, and easy to navigate.
              <br />
              <br />
              I enjoy working across the full stack, shaping interfaces that feel
              modern while still being practical to maintain.
              <br />
              <br />
              My toolkit includes <i><b className="purple">Kotlin, JavaScript, Python, React, and Node.js</b></i>,
              and I like mixing technical structure with clean typography and motion.
            </p>
            <div className="home-cta-actions">
              <Button as={Link} to="/project" className="home-primary-btn">
                View Projects
              </Button>
              <Button
                as={Link}
                to="/resume"
                variant="outline-light"
                className="home-secondary-btn"
              >
                Open Resume
              </Button>
            </div>
          </Col>

          <Col md={5} className="myAvtar">
            <Tilt>
              <div className="home-visual-card">
                <img src={introImage} className="img-fluid home-visual-image" alt="Anisha portrait" />
                <div className="home-visual-caption">
                  <span className="home-visual-caption-label">Creative developer</span>
                  <h3>Designing pages that feel alive and readable.</h3>
                  <p>
                    I like pairing strong visuals with straightforward engineering
                    so the page feels both expressive and reliable.
                  </p>
                </div>
              </div>
            </Tilt>
          </Col>
        </Row>

        <Row className="home-highlights-row">
          {highlights.map((item) => (
            <Col md={4} key={item.title} className="home-highlight-col">
              <div className="home-highlight-card">
                <div className="home-highlight-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Col>
          ))}
        </Row>

        <Row className="home-featured-row">
          <Col md={12} className="home-section-heading-block">
            <p className="home-section-kicker">Selected work</p>
            <h2 className="home-section-subtitle">
              Featured <span className="purple">Projects</span>
            </h2>

          </Col>

          {featuredProjects.map((project) => (
            <Col md={4} key={project.title} className="home-featured-col">
              <div className="home-featured-card">
                <img src={project.image} alt={project.title} className="home-featured-image" />
                <div className="home-featured-body">
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <div className="home-featured-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="home-featured-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        <Row className="home-focus-row align-items-center">
          <Col md={6} className="home-focus-copy">
            <p className="home-section-kicker">How I work</p>
            <h2 className="home-section-subtitle">
              I care about the <span className="purple">details</span>.
            </h2>
            <ul className="home-focus-list">
              {focusPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Col>
          <Col md={6} className="home-focus-art-col">
            <Tilt>
              <div className="home-focus-art">
                <img src={secondImage} alt="Portfolio illustration" className="img-fluid" />
              </div>
            </Tilt>
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Anishasahu-max"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/anisha-sahu-b71462286?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/anishasahu63?igsh=MXd5aXR5dmdwcGFvbA%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
