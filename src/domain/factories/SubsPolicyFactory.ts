import { FIFO, LRU, Random } from '../Policies'
import { type SubsPolicy } from '../Policies'

class SubsPolicyFactory {
  static create(subsType: string): SubsPolicy {
    switch (subsType) {
      case 'FIFO':
        return new FIFO()
      case 'LRU':
        return new LRU()
      case 'Random':
        return new Random()
      default:
        throw new Error('Invalid subs policy type')
    }
  }
}

export { SubsPolicyFactory }
