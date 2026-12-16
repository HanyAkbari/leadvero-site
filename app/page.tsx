import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <div className="flex flex-col items-center gap-4">
        <Image
  src="/vero-logo.png"
  alt="VERO Logo"
  width={900}
  height={900}
  priority
/>
        <p className="text-2xl tracking-[0.3em] uppercase text-zinc-400">
          Coming Soon
        </p>
      </div>
    </main>
  );
}
