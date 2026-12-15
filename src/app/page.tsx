"use client";

import ProjectGrid from "@/src/components/projectGrid";
import * as React from "react";
import Projects from "@/public/projects.json";
import ModalHolder from "@/src/components/modalHolder";

export default function Page() {
  const numberOfHighlights = 3;
  const [isOpen, setIsOpen] = React.useState(
    new Array<boolean>(numberOfHighlights).fill(false),
  );

  let highlightedProjects = Projects.Projects.filter((project) => project.id >= 0).slice(0, numberOfHighlights);

  return (
    <main className="side-margin">
      <h2>Open to Opportunities</h2>
      <h3>Sara Marques</h3>
      <h4>Programmer, Game Designer and Writer</h4>
      <div>
        <p> I am a game designer, programmer and writer. </p>
        <p>
          At Game Dev Técnico, Instituto Superior Técnico's game development
          association, I collaborated with dozens of devs in over 30 game jams
          as a game designer and programmer, using various tools and platforms,
          such as Unity, Unreal Engine and Godot. Through this I earned
          experience in game design, human machine interfaces, and visual/audio
          feedback.
        </p>
        <p>
          I earned my bachelor's degree in computer science from Faculdade de
          Ciências da Universidade de Lisboa, where I learned the fundamentals
          of software development and learned Java, Python, HTML, Javascript,
          and had contact with many other programming languages and aspects of
          software engineering.
        </p>
        <p>
          I also hold a master's degree in computer science from Instituto
          Superior Técnico, where I learned the fundamentals and advanced
          topics of game development, prototyping, and user experience. I has
          also worked as a monitor for Verão na ULisboa, a summer program that
          teaches high school students how to create their own games using
          Gamemaker Studio 2.
        </p>
        <p>
          In my professional career I did frontend development for Collab’s
          OneAgentWeb suite of web applications, primarily working with HTML, JS
          and CSS. I overhauled the web content so it was Web Content
          Accessibility Guidelines (WCAG) Level A compliant, rewriting the
          entire project to be keyboard-navigable, using proper HTML syntax and
          ARIA tools and replacing non-accessible third-party plugins with her
          MY implementations. I also worked with Vue, CSHTML, Jest, CKEditor and
          the Salesforce API.
        </p>
        <p>
          I am passionate, creative, and adaptable, with strong technical,
          communication, and problem-solving skills. I aim to pursue a career
          where I can apply my creativity and continue to challenge myself.
        </p>
      </div>
      <div>
        <h4>Featured Projects</h4>
        <ProjectGrid
          projects={highlightedProjects}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </div>
      <ModalHolder
        projects={highlightedProjects}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </main>
  );
}
