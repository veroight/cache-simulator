import { type WritePolicy } from '../Policies'
import { WriteBack, WriteThrough } from '../Policies'

class WritePolicyFactory {
  static create(hitPolicy: string): WritePolicy {
    switch (hitPolicy) {
      case 'WriteBack':
        return new WriteBack()
      case 'WriteThrough':
        return new WriteThrough()
      case 'WriteAllocate':
        return new WriteThrough()
      case 'WriteNoAllocate':
        return new WriteThrough()
      default:
        throw new Error('Invalid write policy type')
    }
  }
}

export { WritePolicyFactory }
