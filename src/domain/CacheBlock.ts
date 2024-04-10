import { Block } from './Block'
import { Address } from './Address'

class CacheBlock extends Block {
  private tag: number | null = null
  private valid: boolean = false
  private dirty: boolean = false

  constructor(data: number[], size: number, address: Address) {
    super(size, data, address)
  }

  getTag() {
    return this.tag
  }

  getValid() {
    return this.valid
  }

  getDirty() {
    return this.dirty
  }
}

export { CacheBlock }
