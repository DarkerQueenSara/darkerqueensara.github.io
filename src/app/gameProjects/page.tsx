"use client";

import * as React from "react";
import Projects from "@/public/projects.json";
import ProjectGrid from "@/src/components/projectGrid";
import ModalHolder from "@/src/components/modalHolder";

export default function Page() {
  let highlightedProjects = Projects.Projects.filter((project) => {
    return project.type.includes("Game") && project.id >= 0;
  });

  const [isOpen, setIsOpen] = React.useState(
    new Array<boolean>(Projects.Projects.length).fill(false),
  );
  return (
    <div>
      <ProjectGrid
        projects={highlightedProjects}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
      <ModalHolder
        projects={highlightedProjects}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </div>
  );
}
