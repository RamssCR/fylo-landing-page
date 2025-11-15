import { HTMLAttributes } from 'react'
import { AboutItem } from './AboutItem'
import about from '@/data/about.json'
import { classMerger } from '@/utils/classMerger'

/**
 * About section component for the Footer,
 * displaying location and additional information.
 * @param props - HTML attributes for the container element.
 * @returns JSX.Element representing the About section.
 * @example
 * <About />
 */
export const About = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  const [location, ...info] = about

  return (
    <section
      className={classMerger(
        'w-full grid grid-cols-1 gap-y-4 lg:grid-cols-3 lg:gap-x-20',
        className,
      )}
      {...props}
    >
      <AboutItem className="lg:col-span-2" {...location} />
      <div className="w-full flex flex-col gap-4">
        {info.map((item) => (
          <AboutItem key={item.id} {...item} />
        ))}
      </div>
    </section>
  )
}
