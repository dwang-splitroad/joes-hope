import Image from 'next/image'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1140px] px-6 py-20 md:py-28">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-primary md:text-[65px] md:leading-[1.2]">
            About Us
          </h2>
          <div className="mt-6 max-w-[530px] space-y-6 leading-relaxed text-foreground">
            <p>
              Joe&rsquo;s Hope Foundation, Inc. originated from humble beginnings as
              the Joe&rsquo;s Hope Relay for Life team (Fulton County) in 2011. Our
              journey began when Joe Shidler, beloved brother, and friend, was
              diagnosed with Acute Lymphoblastic Leukemia (A.L.L) in late 2010 at
              the young age of 16. Despite his valiant fight, Joe&rsquo;s battle
              with cancer tragically ended on February 18, 2014, at the age of 19.
            </p>
            <p>
              In honor of Joe&rsquo;s courageous spirit and unwavering
              determination, we continued our mission until 2020, when unforeseen
              circumstances, including the COVID-19 pandemic, temporarily halted
              our annual event. Fueled by our commitment to Joe&rsquo;s memory and
              inspired by the countless individuals and families impacted by
              cancer, we established Joe&rsquo;s Hope Foundation as an independent
              non-profit organization.
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/Joes-Hope.png"
            alt="Joe Shidler"
            width={600}
            height={800}
            className="h-auto w-full max-w-[335px]"
          />
        </div>
      </div>
    </section>
  )
}
