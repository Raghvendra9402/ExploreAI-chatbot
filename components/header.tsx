import Image from "next/image";
import Bot from "@/public/AiBot.png";
import { Social } from "./social-buttons";

export default function Header() {
  return (
    <header className="p-3 sticky ">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src={Bot} width={40} height={40} alt="RSxBot" />
          <h2 className="hidden md:block text-2xl font-mono font-extrabold bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] dark:to-white/10 text-transparent bg-clip-text tracking-wider">
            ExploreAI
          </h2>
        </div>
        <Social />
      </div>
    </header>
  );
}
