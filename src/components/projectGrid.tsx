import ProjectThumbnail from "@/src/components/projectThumbnail";
import { Dispatch, SetStateAction } from "react";

export default function ProjectGrid(props: {
  projects: Array<any>;
  isOpen: boolean[];
  setIsOpen: Dispatch<SetStateAction<boolean[]>>;
}) {
  const elements = props.projects.map((project, index) => {
    return (
      <ProjectThumbnail
        key={project.id}
        id={project.id}
        isOpen={props.isOpen}
        setIsOpen={props.setIsOpen}
      />
    );
  });

  return <div className="project-grid">{elements}</div>;
}
