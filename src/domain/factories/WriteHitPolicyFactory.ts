import { type WriteHitPolicy } from '../Policies'
import { WriteBack, WriteThrough } from '../Policies'

class WriteHitPolicyFactory {
  static create(hitPolicy: string): WriteHitPolicy {
    switch (hitPolicy) {
      case 'WriteBack':
        return new WriteBack()
      case 'WriteThrough':
        return new WriteThrough()
      default:
        throw new Error('Invalid write policy type')
    }
  }
}

export { WriteHitPolicyFactory }
