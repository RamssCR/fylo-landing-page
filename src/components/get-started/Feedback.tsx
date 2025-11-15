import { FeedbackProps } from '@/types/feedback'
import { Text } from '@/components/ui/Text'
import { classMerger } from '@/utils/classMerger'

/**
 * Feedback component to display messages based on type.
 * @param props - Object containing type and message.
 * @returns A JSX element representing the feedback message.
 * @example
 * <Feedback type="success" message="Subscription successful!" />
 */
export const Feedback = ({ type = null, message }: FeedbackProps) =>
  type && (
    <Text
      className={classMerger(
        'text-sm font-medium -mt-1.5 md:col-span-2 md:text-left',
        type === 'error' ? 'text-error' : 'text-success',
      )}
    >
      {message}
    </Text>
  )
