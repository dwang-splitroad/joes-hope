import Image from 'next/image'
import { MoveDown } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex flex-col items-center justify-center overflow-hidden bg-cover bg-top px-4 py-40 text-center md:py-52"
      style={{ backgroundImage: "url('/Joes-Hope.jpg')" }}
    >
      {/* Soft wash so the dark tagline stays readable over the photo */}
      <div className="absolute inset-0 -z-10 bg-white/40" aria-hidden="true" />

      <h1 className="sr-only">{"Joe's Hope Foundation"}</h1>

      <Image
        src="/cropped-joes-hope-logo.png"
        alt="Joe's Hope Foundation"
        width={253}
        height={174}
        priority
        className="h-auto w-[200px] md:w-[253px]"
      />

      <p className="mt-4 text-xl font-semibold text-black [text-shadow:0_1px_8px_rgba(255,255,255,0.8)] md:text-[28px]">
        A Resource for Cancer Care Assistance
      </p>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="mt-10 inline-flex h-12 w-12 items-center justify-center text-black transition-transform hover:translate-y-1"
      >
        <MoveDown className="h-8 w-8" strokeWidth={1.75} />
      </a>
    </section>
  )
}
