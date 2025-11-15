import { Banner } from '@/components/banner/Banner'
import { CallToAction } from '@/components/call-to-action/CallToAction'
import { Footer } from '@/components/footer/Footer'
import { GetStarted } from '@/components/get-started/GetStarted'
import { Header } from '@/components/header/Header'
import { Perks } from '@/components/perks/Perks'
import { Testimonials } from '@/components/testimonials/Testimonials'

/**
 * The main landing page component.
 * Contains header, banner, perks, call to action,
 * testimonials, get started section, and footer.
 * @returns JSX.Element The landing page layout.
 * @example
 * <Page />
 */
export default function Page() {
  return (
    <main className="w-full min-h-dvh flex flex-col">
      <Header />
      <Banner />
      <section className="w-full bg-background flex flex-col gap-8 py-16">
        <Perks />
        <CallToAction />
        <Testimonials />
        <GetStarted />
      </section>
      <Footer />
    </main>
  )
}
