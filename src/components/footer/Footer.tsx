import { About } from './About'
import Image from 'next/image'
import { Links } from './Links'

/**
 * Renders the footer component.
 * Displays the company logo, about section, and navigation links.
 * @returns JSX.Element representing the Footer.
 * @example
 * <Footer />
 */
export const Footer = () => (
  <footer className="bg-background-contrast w-full px-7 pt-72 md:pt-52 pb-6">
    <section className="w-full max-w-7xl mx-auto flex flex-col gap-16">
      <Image
        src="/images/logo.svg"
        alt="Fylo Logo"
        width={111}
        height={20}
        className="w-54 h-auto"
      />
      <section className="w-full grid grid-cols-1 gap-y-12 lg:grid-cols-7 lg:gap-x-24">
        <About className="lg:col-span-4" />
        <Links className="lg:col-span-3" />
      </section>
    </section>
  </footer>
)
