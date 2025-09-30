import { QuoteCard } from "@/components/Quote";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[var(--bb-blush)]">
      <header className="container relative isolate mx-auto flex min-h-[60vh] w-full max-w-5xl items-center justify-between overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="relative z-10 max-w-xl text-left">
          <p className="mb-2 text-xs font-medium tracking-wide text-[var(--bb-periwinkle)]">Helsinki, Finland</p>
          <h1 className="text-4xl font-semibold leading-tight text-[var(--bb-pink)] sm:text-6xl">Bitsy Witsy</h1>
          <p className="mt-3 text-base text-[var(--bb-rose)] sm:text-lg">Scandi-chic Pomeranian influencer. Editorial style. Effortlessly fluffy.</p>
        </div>
        <div className="relative z-10">
          <Image src="/bitsy-witsy.jpg" alt="Bitsy Witsy" width={420} height={420} className="h-auto w-[260px] rounded-2xl shadow-2xl ring-1 ring-white/30 sm:w-[340px]" priority />
        </div>
      </header>

      <main className="mx-auto mt-10 flex w-full max-w-5xl flex-col gap-8 px-6 sm:mt-14 sm:gap-10">
        <QuoteCard />
      </main>

      <footer className="mx-auto mt-16 w-full max-w-5xl px-6 pb-10 text-xs text-[var(--bb-rose)]">
        © {new Date().getFullYear()} Bitsy Witsy
      </footer>
    </div>
  );
}
