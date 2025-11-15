import { HTMLAttributes } from 'react'
import { classMerger } from '@/utils/classMerger'

/**
 * Text component for rendering paragraph text with consistent styling.
 * @param props - Props for the Text component.
 * @returns A styled paragraph element.
 * @example
 * <Text className="my-custom-class">This is some text.</Text>
 */
export const Text = ({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => (
  <p
    className={classMerger(
      'font-mono leading-6.5 text-base text-light',
      className,
    )}
    {...props}
  />
)
