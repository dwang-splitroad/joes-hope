import Image from 'next/image'

export function Mission() {
  return (
    <section id="mission" className="mx-auto max-w-[1140px] px-6 pb-20 md:pb-28">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="order-2 flex justify-center md:order-1">
          <Image
            src="/Joes-Hope-2.png"
            alt="Joe's Hope Foundation community support"
            width={600}
            height={800}
            className="h-auto w-full max-w-[360px]"
          />
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-4xl font-bold tracking-tight text-primary md:text-[65px] md:leading-[1.2]">
            Our Mission
          </h2>
          <div className="mt-6 max-w-[430px] space-y-6 leading-relaxed text-foreground">
            <p>
              At Joe&rsquo;s Hope Foundation, we are steadfastly dedicated to
              serving as a beacon of support and assistance for cancer patients
              and their families. Our comprehensive assistance program
              encompasses vital necessities such as mortgage and car payments, as
              well as practical resources like gas and grocery cards. Through
              collaborative efforts with local businesses and organizations, we
              further extend our reach, offering additional comforts such as free
              blankets, clothing, grooming services, and cancer-related
              prescriptions. Care packages are also provided to those in need,
              offering a tangible expression of comfort and solidarity during
              challenging times.
            </p>
            <p>
              In addition to our commitment to cancer care assistance, we proudly
              contribute to the well-being of our community&rsquo;s youth. Through
              strategic partnerships with the Rochester Community School
              District, we actively alleviate school lunch debt and invest in the
              advancement of biomedical education by supporting Biomedical
              classes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
