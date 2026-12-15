import React, { Dispatch, SetStateAction, useEffect, useRef } from "react";
import Projects from "@/public/projects.json";
import Image from "next/image";
import SkillTab from "@/src/components/skillTab";

function safelyShowModal(dialog: HTMLDialogElement | null) {
  if (dialog && !dialog.open) {
    dialog.showModal();
  }
}

export default function ProjectModal(props: {
  id: number;
  isOpen: boolean[];
  setIsOpen: Dispatch<SetStateAction<boolean[]>>;
}) {
  const assignedProject = Projects.Projects[props.id - 1];
  let imagePath = assignedProject.imagePath ? assignedProject.imagePath : "";
  let gameName = assignedProject.gameName ? assignedProject.gameName : "";
  let description = assignedProject.description
    ? assignedProject.description
    : "";
  let skills = assignedProject.skills.sort();

  let idString = "projectModal" + props.id;
  let screenshots: { id: number; path: string | null }[] =
    assignedProject.screenshots;

  const dialogRef = useRef<HTMLDialogElement>(null);
  let isOpen = props.isOpen;
  let setIsOpen = props.setIsOpen;

  useEffect(() => {
    console.log("UseEffect ", isOpen);
    const dialog = dialogRef.current;

    if (isOpen[assignedProject.id - 1]) {
      safelyShowModal(dialog);
    } else {
      dialog?.close();
    }

    return () => {
      dialog?.close();
    };
  }, [assignedProject.id, isOpen]);

  const mediaGallery = screenshots.map((screenshot) => {
    if (screenshot && screenshot.path && screenshot.path.length > 0) {
      if (
        screenshot.path.endsWith(".png") ||
        screenshot.path.endsWith(".jpg") ||
        screenshot.path.endsWith(".webp")
      ) {
        return (
          <div
            key={screenshot.id}
            className=""
            role="group"
            aria-roledescription="slide"
            aria-label={screenshot.id + " of " + screenshots.length}
            data-carousel-item
          >
            <img src={screenshot.path} className="" alt="" />
          </div>
        );
      } else if (screenshot.path.endsWith(".mp4")) {
        return (
          <div
            key={screenshot.id}
            className=""
            role="group"
            aria-roledescription="slide"
            aria-label={screenshot.id + " of " + screenshots.length}
            data-carousel-item
          >
            <video className="" controls>
              <source src={screenshot.path} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
        );
      } else {
        return null;
      }
    }
    return null;
  });

  let paragraphs = description.split("\n").map((line, index) => {
    return <p key={index}>{line}</p>;
  });

  let links = assignedProject.links.map((link, index) => {
    return (
      <a key={link.id} className="btn" href={link.link}>
        {link.label}
      </a>
    );
  });

  return (
    <dialog
      ref={dialogRef}
      aria-modal={true}
      aria-label={gameName}
      id={idString}
    >
      <div className="modal-header">
        <h5>{gameName}</h5>
        <SkillTab skills={skills} />
        <button
          className="btn"
          onClick={() => {
            console.log("modal " + assignedProject.id + " onClick");
            const nextIsOpen = isOpen.map((c, i) => {
              if (i === assignedProject.id - 1) {
                // Increment the clicked counter
                return false;
              } else {
                // The rest haven't changed
                return isOpen[i];
              }
            });
            setIsOpen(nextIsOpen);
          }}
        >
          <span className="sr-only">Close Project</span>
          <span aria-hidden={true}>X</span>
        </button>
      </div>
      <div className="links-holder">{links}</div>
      <div>{paragraphs}</div>
      <section
        aria-roledescription="carousel"
        id="gallery"
        className="carousel"
        data-carousel="slide"
        aria-label={gameName + " Screenshots"}
      >
        <div
          className="carousel-track"
          tabIndex={0}
          role="group"
          aria-label="Slides"
        >
          {mediaGallery}
        </div>
        {/*<div className="carousel-controls">
          <button
            type="button"
            className="previous-button"
            data-direction="previous"
          >
            Previous slide
          </button>
          <button type="button" className="next-button" data-direction="next">
            Next slide
          </button>
        </div>
        <p className="visually-hidden" role="status" aria-live="polite"></p>

        <nav className="carousel-markers" aria-label="Choose a slide"></nav>
        */}
      </section>
    </dialog>
  );
}
