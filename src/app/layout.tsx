import HeaderList from "@/src/components/headerList";
import * as React from "react";
import "./globals.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as FontAwesomeBrand from "@fortawesome/free-brands-svg-icons";

import { Rubik } from "next/font/google";
const rubik = Rubik({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={rubik.className}>
      <head>
        <title>Sara Marques&#39; Portfolio</title>
      </head>
      <body>
        <header className="size-full">
          <HeaderList />
        </header>
        {children}
        <footer>
          <div className="footer-inner side-margin">
            <div className="footer-left">
              <span>Sara Marques</span>
              <br />
              <span>Programmer, Game Designer and Writer</span>
            </div>
            <div className="footer-center">
              <a href="https://github.com/DarkerQueenSara">
                <span className="sr-only">Github</span>
                <FontAwesomeIcon
                  aria-hidden="true"
                  icon={FontAwesomeBrand.faGithub}
                />
              </a>
              <a href="https://www.linkedin.com/in/saramarquesgamedev/">
                <span className="sr-only">LinkedIn</span>
                <FontAwesomeIcon
                  aria-hidden="true"
                  icon={FontAwesomeBrand.faLinkedin}
                />
              </a>
              <a href="https://darkqueensara.itch.io/">
                <span className="sr-only">Itch.io</span>
                <FontAwesomeIcon
                  aria-hidden="true"
                  icon={FontAwesomeBrand.faItchIo}
                />
              </a>
            </div>
            <div className="footer-right">
              <a href="mailto:saramarquesgamedev@gmail.com">
                saramarquesgamedev@gmail.com
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>Built with React.js and Next.js</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
