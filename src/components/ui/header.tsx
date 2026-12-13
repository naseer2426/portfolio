import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import signature from "../../../public/signature.png";

export function Header() {
  return (
    <header className="masthead">
      <Link href="/" aria-label="Home"><Image src={signature} alt="Naseer Ahmed Khan" width={126} unoptimized priority /></Link>
      <nav aria-label="Main">
        <a href="/#projects">Projects</a>
        <a href="/#music">Music</a>
        <Link href="/blog">Blog <ArrowUpRight size={16} /></Link>
      </nav>
    </header>
  );
}
