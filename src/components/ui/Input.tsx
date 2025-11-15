import { InputHTMLAttributes } from 'react'
import { classMerger } from '@/utils/classMerger'

/**
 * Renders an input element with predefined styles.
 * @param props - Input HTML attributes.
 * @returns A styled input element.
 * @example
 * <Input placeholder="Enter text" />
 */
export const Input = ({
  className,
  type = 'text',
  ...props
}: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    type={type}
    className={classMerger(
      'w-full rounded-full bg-light placeholder:text-accent/50 px-4 py-2.5 text-base focus:outline-none',
      'focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-background text-background-contrast',
      className,
    )}
    {...props}
  />
)
