import Image from 'next/image'
import { Text } from '@/components/ui/Text'
import about from '@/data/about.json'
import { classMerger } from '@/utils/classMerger'

type AboutItemProps = (typeof about)[number] & {
  className?: string
}

/**
 * Item component for the About section in the Footer,
 * displaying an icon and its corresponding description.
 * @param props - Props containing icon and description.
 * @returns JSX.Element representing an About item.
 * @example
 * <AboutItem
 *   icon="/images/icon-location.svg"
 *   description="Lorem ipsum dolor sit amet."
 * />
 */
export const AboutItem = ({ icon, className, description }: AboutItemProps) => (
  <article className={classMerger('flex items-start gap-6', className)}>
    <Image
      src={icon}
      alt=""
      width={20}
      height={20}
      className="w-4 h-auto shrink-0 mt-1.25"
      aria-hidden="true"
    />
    <Text>{description}</Text>
  </article>
)
