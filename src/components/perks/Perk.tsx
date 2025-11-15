import Image from 'next/image'
import { Title } from '@/components/ui/Title'
import { Text } from '@/components/ui/Text'

type PerkProps = {
  title: string
  description: string
  icon: string
}

/**
 * Component representing a single perk with an icon, title, and description.
 * @param props - The properties for the Perk component.
 * @returns A JSX element representing the Perk.
 * @example
 * <Perk
 *   title="Secure Storage"
 *   description="Your files are stored securely with end-to-end encryption."
 *   icon="/icons/secure-storage.svg"
 * />
 */
export const Perk = ({ title, description, icon }: Readonly<PerkProps>) => (
  <article className="flex flex-col items-center gap-4 text-center">
    <Image
      src={icon}
      alt={`${title} icon`}
      width={64}
      height={64}
      className="size-24 lg:size-32 object-contain mb-2"
      aria-hidden="true"
    />
    <Title as="h3" className="text-xl lg:text-2xl font-bold">
      {title}
    </Title>
    <Text className="lg:px-12">{description}</Text>
  </article>
)
