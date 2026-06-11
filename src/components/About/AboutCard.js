import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Anisha Sahu </span>
            from <span className="purple"> Greater Noida, India.</span>
            <br />
            I am currently doing B.Tech CSE at Galgotias University and I like
            building products that feel thoughtful from the first screen to the
            last interaction.
            <br />
            My journey began when I realized “Hello World” wasn’t just a program
            - it was an invitation to build useful, visual, and interactive
            experiences that people actually enjoy using.
            <br />
            <br />
            I enjoy working on interfaces that mix structure and style: layout,
            typography, motion, and the details that make a page feel complete.
            I am equally comfortable exploring Android ideas, frontend systems,
            and backend flows when a project needs the full stack.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Guitar & Jamming
            </li>
            <li className="about-activity">
              <ImPointRight /> Photography
            </li>
            <li className="about-activity">
              <ImPointRight /> Reading (Fiction)
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring UI inspiration and visual references
            </li>
            <li className="about-activity">
              <ImPointRight /> Learning new tools and production workflows
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Coding to make the world a better place to live in!"{" "}
          </p>
          <footer className="blockquote-footer">Anisha</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
