import { WriteAllocate, WriteNoAllocate, type WriteMissPolicy } from '../Policies'

class WriteMissPolicyFactory {
  static create(hitPolicy: string): WriteMissPolicy {
    switch (hitPolicy) {
      case 'WriteAllocate':
        return new WriteAllocate()
      case 'WriteNoAllocate':
        return new WriteNoAllocate()
      default:
        throw new Error('Invalid write policy type')
    }
  }
}

export { WriteMissPolicyFactory }
