import { CustomLink } from '@/components/ui/Link'
import Image from 'next/image'
import links from '@/data/links.json'

/**
 * Header component displaying the logo and navigation links.
 * @returns The rendered Header component.
 * @example
 * <Header />
 */
export const Header = () => (
  <header className="flex items-center justify-between py-10 px-6 md:px-12">
    <CustomLink href="/">
      <Image
        src="/images/logo.svg"
        alt="Fylo logo"
        className="w-24 lg:w-36 h-auto"
        loading="eager"
        width={120}
        height={24}
      />
    </CustomLink>
    <nav className="flex items-center gap-6 lg:gap-16">
      {links.map((link) => (
        <CustomLink key={link.id} href={link.url}>
          {link.label}
        </CustomLink>
      ))}
    </nav>
  </header>
)
