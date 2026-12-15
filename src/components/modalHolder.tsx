import ProjectModal from "@/src/components/projectModal";
import { Dispatch, SetStateAction } from "react";
import * as React from "react";

export default function ModalHolder(props: {
  projects: Array<any>;
  isOpen: boolean[];
  setIsOpen: Dispatch<SetStateAction<boolean[]>>;
}) {
  const elements = props.projects.map((project) => {
    return (
      <ProjectModal
        key={project.id}
        id={project.id}
        isOpen={props.isOpen}
        setIsOpen={props.setIsOpen}
      />
    );
  });

  return (
    <div id="dialog_layer" className="dialog-layer">
      {elements}
    </div>
  );
}
