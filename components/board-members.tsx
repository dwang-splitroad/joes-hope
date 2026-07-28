import Image from 'next/image'

const BOARD = [
  { name: 'Angie McNees', role: 'President' },
  { name: 'Lacey Shidler', role: 'Vice President & Resource Director' },
  { name: 'Amy Gamble', role: 'Secretary' },
  { name: 'Dustin Shidler', role: 'Marketing Director' },
]

export function BoardMembers() {
  return (
    <section id="board" className="bg-muted">
      <div className="mx-auto grid max-w-[1140px] items-center gap-12 px-6 py-20 md:grid-cols-[2fr_1fr] md:py-32">
        <div>
          <p className="max-w-[520px] leading-relaxed text-foreground">
            As we reflect on our journey, we are immensely proud of the strides
            we have made in just under four years. Looking ahead to 2024, we
            anticipate another year of meaningful impact and growth.
          </p>

          <h2 className="mt-8 text-3xl font-semibold tracking-tight text-black md:text-[46px] md:leading-[1.2]">
            Board Members
          </h2>
          <ul className="mt-6 space-y-2 leading-relaxed text-foreground">
            {BOARD.map((member) => (
              <li key={member.name}>
                <span className="font-semibold">{member.name}:</span>{' '}
                {member.role}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center md:justify-end">
          <Image
            src="/Joes-Hope-1.jpg"
            alt="Joe's Hope Foundation board members at a community event"
            width={600}
            height={800}
            className="h-auto w-full max-w-[305px] border-[6px] border-primary"
          />
        </div>
      </div>
    </section>
  )
}
