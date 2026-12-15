import { Dispatch, SetStateAction } from "react";
import Projects from "@/public/projects.json";
import Image from "next/image";

export default function ProjectThumbnail(props: {
  id: number;
  isOpen: boolean[];
  setIsOpen: Dispatch<SetStateAction<boolean[]>>;
}) {
  const assignedProject = Projects.Projects[props.id - 1];
  let isOpen = props.isOpen;
  let setIsOpen = props.setIsOpen;

  let imagePath = assignedProject.imagePath
    ? assignedProject.imagePath
    : undefined;
  let gameName = assignedProject.gameName;

  return (
    <button
      className="round"
      onClick={() => {
        console.log("thumb " + assignedProject.id + " onClick");
        const nextIsOpen = isOpen.map((c, i) => {
          if (i === assignedProject.id - 1) {
            // Increment the clicked counter
            return true;
          } else {
            // The rest haven't changed
            return isOpen[i];
          }
        });
        setIsOpen(nextIsOpen);
      }}
    >
      <img className="project-thumbnail" src={imagePath} alt={""} />
      <div className="project-name">{gameName}</div>
    </button>
  );
}
