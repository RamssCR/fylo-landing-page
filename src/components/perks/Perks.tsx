import { Perk } from './Perk'
import perks from '@/data/perks.json'

/**
 * Renders a component that displays a list of perks.
 * @returns A JSX element representing the perks section.
 * @example
 * <Perks />
 */
export const Perks = () => (
  <section className="w-full max-w-5xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12">
    {perks.map((perk) => (
      <Perk key={perk.id} {...perk} />
    ))}
  </section>
)
