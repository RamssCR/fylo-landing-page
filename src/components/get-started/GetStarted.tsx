import { Text } from '@/components/ui/Text'
import { Title } from '@/components/ui/Title'
import { SubscribeForm } from './SubscribeForm'

/**
 * GetStarted component renders a section for users to get early access.
 * @returns A JSX element representing the Get Started section.
 * @example
 * <GetStarted />
 */
export const GetStarted = () => (
  <section className="w-full flex justify-center items-center md:min-h-[25dvh] px-8">
    <article className="-mb-58 md:-mb-70 lg:-mb-80 z-10 w-full max-w-3xl rounded-lg bg-muted shadow-lg py-8 px-7 lg:px-10 lg:py-10 flex flex-col items-center gap-4 text-center">
      <Title as="h4" className="text-xl lg:text-2xl font-semibold">
        Get early access today
      </Title>
      <Text className="leading-6.5">
        It only takes a minute to sign up and our free starter tier is extremely
        generous. If you have any questions, our support team would be happy to
        help you.
      </Text>
      <SubscribeForm className="mt-2" />
    </article>
  </section>
)
