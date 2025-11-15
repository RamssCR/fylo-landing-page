import Image from 'next/image'
import { Text } from '@/components/ui/Text'
import { Title } from '@/components/ui/Title'

type TestimonialProps = {
  name: string
  role: string
  picture: string
  testimonial: string
}

/**
 * Displays a testimonial with user's name, role, picture, and their testimonial text.
 * @param props - The properties for the testimonial component.
 * @returns A JSX element representing the testimonial.
 * @example
 * <Testimonial
 *   name="Jane Doe"
 *   role="Software Engineer"
 *   picture="/images/jane-doe.jpg"
 *   testimonial="This product has changed my life!"
 * />
 */
export const Testimonial = ({
  name,
  role,
  picture,
  testimonial,
}: TestimonialProps) => (
  <article className="w-full py-8 px-6 rounded-md border-4 bg-accent border-muted flex flex-col gap-6">
    <Text className="leading-6.5">{testimonial}</Text>
    <div className="w-full flex items-center gap-3.5">
      <Image
        src={picture}
        alt={name}
        width={48}
        height={48}
        className="size-12 rounded-full object-cover"
      />
      <div className="flex flex-col items-start">
        <Title className="text-base font-semibold" as="h5">
          {name}
        </Title>
        <Text>{role}</Text>
      </div>
    </div>
  </article>
)
