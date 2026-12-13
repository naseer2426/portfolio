import { Cube } from "@/components/ui/cube";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Atom, BookOpen, Box, CodeXml, Github, Linkedin, MicVocal } from "lucide-react";
import config from "@/config/config.json";
import me from "../../../public/me.png";

const icons = [CodeXml, Box, Atom, MicVocal];

function Portrait() {
  return (
    <div className="portrait">
      <div className="sun" />
      <svg viewBox="0 0 500 500" aria-hidden="true" className="orbit">
        <g transform="rotate(-23 250 280)" fill="none" stroke="currentColor" strokeWidth="1.7">
          <ellipse cx="250" cy="280" rx="269" ry="87" />
          <circle cx="493" cy="243" r="6" fill="currentColor" />
        </g>
      </svg>
      <Image src={me} alt="Naseer playing the ukulele" sizes="(max-width: 760px) 88vw, 440px" priority />
      <svg viewBox="0 0 500 500" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M365 63l12 -29m2 38 29 -22m-18 38 26 -6" />
        <g className="notes">
          <path d="M65 169q-3 -19 -12 -53l39 -21 13 51 M56 125l38 -21" />
          <path fill="currentColor" d="M65 168c-2 -11 -27 1 -20 10 6 7 23 -2 20 -10Zm40 -22c-3 -11 -27 1 -20 10 5 6 23 -2 20 -10Z" />
          <path d="M445 232l8 -42q3 11 15 16t7 19" />
          <path fill="currentColor" d="M445 232c1 -10 -22 -6 -21 4 1 8 19 6 21 -4Z" />
        </g>
        <g transform="translate(76 365) rotate(-14) scale(.46)">
          <g className="cube-sticker">
            <path fill="var(--ink)" stroke="var(--ink)" strokeWidth="28" d="M0 -100 100 -48V52L0 104 -100 52V-48Z" />
            <Cube />
          </g>
        </g>
        <path fill="currentColor" stroke="none" d="M138 43q3 23 22 25 -20 4 -22 26 -3 -22 -22 -26 20 -3 22 -25M448 350q4 32 31 35 -27 3 -31 35 -4 -32 -31 -35 27 -3 31 -35" />
        <path fill="var(--portrait-blue)" stroke="none" d="M477 338q1 16 15 18 -14 2 -15 18 -2 -16 -16 -18 14 -2 16 -18" />
      </svg>
    </div>
  );
}

export function IntroSection() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="role">Senior software engineer</p>
          <h1>Naseer<br />Ahmed <b>Khan<svg viewBox="0 0 250 24" aria-hidden="true">
            <path d="M2 17Q112 -8 248 7Q128 5 4 23Z" />
          </svg></b><span>.</span></h1>
          <p className="bio">{config.intro}</p>
          <div className="socials">
            <a href="https://github.com/naseer2426" target="_blank" rel="noreferrer">
              <Github size={19} /> GitHub <ArrowUpRight size={16} />
            </a>
            <Link href="/blog"><BookOpen size={18} /> Blog</Link>
            <a href="https://www.linkedin.com/in/naseer-ahmed-khan-ntu/" target="_blank" rel="noreferrer">
              <Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <Portrait />
      </section>
      <ul className="interests">
        {config.skills.map((skill, index) => {
          const Icon = icons[index];
          return <li key={skill}>{Icon && <Icon size={22} />} {skill}</li>;
        })}
      </ul>
    </>
  );
}
