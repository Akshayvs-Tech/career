import Image from "next/image";
import Quiz from "./quiz";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-4 py-6 sm:px-8 sm:py-8">
      <header>
        <Image
          src="/chapter-1-logo.svg"
          alt="Chapter 1"
          width={530}
          height={219}
          className="h-14 w-auto sm:h-16"
          priority
          unoptimized
        />
      </header>
      <main className="flex flex-1 flex-col justify-center py-8">
        <Quiz />
      </main>
      <footer className="text-sm text-ink/80">
        Chapter 1 career guidance,{" "}
        <a href="tel:+919747922228" className="underline underline-offset-4">
          97479 22228
        </a>
      </footer>
    </div>
  );
}
