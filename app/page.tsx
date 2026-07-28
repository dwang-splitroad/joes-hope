import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Mission } from '@/components/mission'
import { BoardMembers } from '@/components/board-members'
import { DonateSponsor } from '@/components/donate-sponsor'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Mission />
        <BoardMembers />
        <DonateSponsor />
      </main>
      <SiteFooter />
    </div>
  )
}
