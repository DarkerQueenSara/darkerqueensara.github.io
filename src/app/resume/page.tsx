import * as React from "react";
import Roles from "@/public/roles.json";
import ResumeItem from "@/src/components/resumeItem";
import SkillTab from "@/src/components/skillTab";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as FontAwesome from "@fortawesome/free-solid-svg-icons";

export default function Page() {
  let roles = Roles.Roles;

  const educationElements = roles
    .filter((role) => role.type == "Education")
    .map((role) => {
      return <ResumeItem key={role.id} id={role.id} />;
    });

  const experienceElements = roles
    .filter((role) => role.type == "Experience")
    .map((role) => {
      return <ResumeItem key={role.id} id={role.id} />;
    });

  const organizationElements = roles
    .filter((role) => role.type == "Organizations")
    .map((role) => {
      return <ResumeItem key={role.id} id={role.id} />;
    });

  const recognitionElements = roles
    .filter((role) => role.type == "Recognition")
    .map((role) => {
      return <ResumeItem key={role.id} id={role.id} />;
    });

  return (
    <div className="side-margin">
      <h2>Resume</h2>
      <a className="btn round" href="/Sara Marques CV.pdf">
        <FontAwesomeIcon aria-hidden="true" icon={FontAwesome.faDownload} />
        Download CV
      </a>
      <div className="resume-holder">
        <div>
          <h3>Education</h3>
          <ul>{educationElements}</ul>
          <h3>Experience</h3>
          <ul>{experienceElements}</ul>
          <h3>Organizations</h3>
          <ul>{organizationElements}</ul>
          <h3>Recognition</h3>
          <ul>{recognitionElements}</ul>
        </div>
        <div>
          <h3>Game Development</h3>
          <SkillTab
            skills={[
              "Unity",
              "Godot/GDScript",
              "Game Design",
              "Narrative Design",
              "Systems Design",
              "Technical Design",
            ]}
          ></SkillTab>
          <h3>Front-End Development</h3>
          <SkillTab
            skills={[
              "HTML",
              "JavaScript",
              "TypeScript",
              "CSS",
              "React.js",
              "Next.js",
              "WCAG",
              "Vue.js",
              "Angular",
              "ASP.Net MVC",
              "Node.js",
              "Bootstrap.js",
              "CKEditor",
              "jQuery",
              "JEST",
            ]}
          ></SkillTab>
          <h3>Back-End Development</h3>
          <SkillTab skills={["C#", "Java", "Python", "SQL"]}></SkillTab>
          <h3>Git and Project Management</h3>
          <SkillTab
            skills={[
              "Agile Methodologies",
              "Azure Boards",
              "Scrum",
              "JIRA",
              "Git",
              "Gitflow",
              "Azure Pipelines",
            ]}
          ></SkillTab>
          <h3>Soft Skills</h3>
          <SkillTab
            skills={[
              "Creativity",
              "Problem Solving",
              "Leadership",
              "Strong Communication",
              "Critical Thinking",
              "Public Speaking",
              "Eager and Able to Learn",
            ]}
          ></SkillTab>
          <h3>Languages</h3>
          <SkillTab skills={["English", "Portuguese"]}></SkillTab>
        </div>
      </div>
    </div>
  );
}
