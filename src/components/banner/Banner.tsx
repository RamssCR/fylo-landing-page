import { Button } from '@/components/ui/Button'
import Image from 'next/image'
import { Text } from '@/components/ui/Text'
import { Title } from '@/components/ui/Title'

/**
 * Banner component displaying an introductory section with an
 * illustration, title, description, and call-to-action button.
 * @returns A JSX element representing the banner section.
 * @example
 * <Banner />
 */
export const Banner = () => (
  <section className="relative w-full">
    <section className="w-full flex flex-col items-center justify-center gap-10 px-6">
      <Image
        src="/images/illustration-intro.png"
        alt="Intro Illustration"
        width={540}
        height={300}
        className="w-full max-w-xl h-auto"
        loading="eager"
      />
      <div className="max-w-2xl flex flex-col gap-6 items-center relative">
        <Title
          as="h2"
          className="text-[1.870em] lg:text-4xl lg:leading-12 font-semibold tracking-normal text-center"
        >
          All your files in one secure location, accessible anywhere.
        </Title>
        <Text className="text-center lg:px-22">
          Fylo stores all your most important files in one secure location.
          Access them wherever you need, share and collaborate with friends,
          family, and co-workers.
        </Text>
        <Button className="px-14 mt-2 lg:px-20">Get Started</Button>
      </div>
    </section>
    <picture className="absolute bottom-0 left-0 w-full h-auto -z-10">
      <source
        media="(min-width: 1024px)"
        srcSet="/images/bg-curvy-desktop.svg"
      />
      <img
        src="/images/bg-curvy-mobile.svg"
        alt=""
        aria-hidden="true"
        className="w-full h-auto"
      />
    </picture>
  </section>
)
