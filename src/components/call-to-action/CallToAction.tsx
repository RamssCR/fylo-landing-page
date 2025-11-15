import { CustomLink } from '@/components/ui/Link'
import Image from 'next/image'
import { Text } from '@/components/ui/Text'
import { Title } from '@/components/ui/Title'

/**
 * Component that renders the Call To Action section.
 * @returns JSX.Element - The Call To Action section.
 * @example
 * <CallToAction />
 */
export const CallToAction = () => (
  <section className="w-full mx-auto max-w-6xl pt-16 px-8 grid grid-cols-1 gap-y-6 lg:grid-cols-5 lg:gap-x-5 md:place-items-center">
    <Image
      src="/images/illustration-stay-productive.png"
      alt="Stay Productive"
      width={1000}
      height={720}
      className="h-auto w-full max-w-xl lg:col-span-3"
      loading="eager"
    />
    <section className="flex flex-col items-start gap-2 lg:col-span-2">
      <Title as="h4" className="text-xl lg:text-[2.75em] font-bold leading-12">
        Stay productive, wherever you are
      </Title>
      <Text>
        Never let location be an issue when accessing your files. Fylo has you
        covered for all of your file storage needs.
      </Text>
      <Text>
        Securely share files and folders with friends, family and colleagues for
        live collaboration. No email attachments required!
      </Text>
      <CustomLink
        href="/"
        className="mt-4 text-base lg:text-base text-primary-background py-2 border-b border-primary-background hover:text-light hover:border-light group"
      >
        See how Fylo works
        <Image
          src="/images/icon-arrow.svg"
          alt="Arrow Icon"
          width={16}
          height={16}
          className="inline-block ml-2 group-hover:invert group-hover:brightness-0"
          aria-hidden="true"
        />
      </CustomLink>
    </section>
  </section>
)
