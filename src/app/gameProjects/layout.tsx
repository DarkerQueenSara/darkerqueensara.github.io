import * as React from "react";

export default function SoftwareProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="side-margin">{children}</section>;
}
