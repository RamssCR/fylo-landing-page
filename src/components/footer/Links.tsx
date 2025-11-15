import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { HTMLAttributes } from 'react'
import Link from 'next/link'
import { classMerger } from '@/utils/classMerger'
import { icons } from '@/helpers/icons'
import links from '@/data/footer.json'

/**
 * Links section component for the Footer,
 * displaying navigation links and social media icons.
 * @param props - HTML attributes for the container element.
 * @returns JSX.Element representing the Links section.
 * @example
 * <Links />
 */
export const Links = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <section
    className={classMerger(
      'w-full grid grid-cols-1 gap-y-10 lg:grid-cols-5 lg:gap-x-16',
      className,
    )}
    {...props}
  >
    <section className="w-full grid grid-cols-1 gap-y-4 lg:grid-cols-2 lg:col-span-3 lg:grid-rows-5 lg:gap-x-8">
      {links.map((link) => (
        <Link
          key={link.id}
          href={link.url}
          className="hover:text-primary-background transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </section>
    <section className="w-full flex items-center lg:items-start lg:col-span-2 gap-4">
      {icons.map((item) => (
        <Link
          key={item.id}
          href={item.url}
          aria-label={item['aria-label']}
          className="size-9 shrink-0 group flex items-center border border-light justify-center rounded-full hover:border-primary-background transition-colors"
        >
          <FontAwesomeIcon
            icon={item.icon}
            className="text-light size-4 group-hover:text-primary-background transition-colors"
          />
        </Link>
      ))}
    </section>
  </section>
)
