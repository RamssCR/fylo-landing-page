import Image from 'next/image'
import { Testimonial } from './Testimonial'
import testimonials from '@/data/testimonials.json'

/**
 * Displays a collection of testimonials.
 * @returns A JSX element representing the testimonials section.
 * @example
 * <Testimonials />
 */
export const Testimonials = () => (
  <section className="w-full flex justify-center items-center px-8 min-h-[175dvh] lg:min-h-[75dvh]">
    <section className="w-full max-w-6xl flex flex-col items-center gap-8 lg:flex-row relative z-10">
      <Image
        src="/images/bg-quotes.png"
        alt="Background Quotes"
        width={80}
        height={80}
        aria-hidden="true"
        className="absolute -top-7 left-2 lg:-top-9 lg:-left-2 -z-10 w-10 lg:w-14"
      />
      {testimonials.map((testimonial) => (
        <Testimonial key={testimonial.id} {...testimonial} />
      ))}
    </section>
  </section>
)
