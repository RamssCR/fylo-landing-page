import type { HTMLAttributes } from 'react'
import { classMerger } from '@/utils/classMerger'

type TitleProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

/**
 * Title component for rendering headings with consistent styling.
 * @param props - Props for the Title component.
 * @returns A styled heading element.
 * @example
 * <Title as="h2" className="my-custom-class">My Title</Title>
 * @example
 * <Title>Default H1 Title</Title>
 */
export const Title = ({ as: Tag = 'h1', className, ...props }: TitleProps) => (
  <Tag
    className={classMerger(
      'font-sans font-bold leading-tight tracking-tight text-light',
      className,
    )}
    {...props}
  />
)
