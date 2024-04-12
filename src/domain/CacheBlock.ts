import { Block } from './Block'
import { Address } from './Address'

class CacheBlock extends Block {
  private tag: number | null = null
  private valid: boolean = false
  private dirty: boolean = false

  constructor(data: number[] | null | [string, string], size: number, address: Address | null) {
    super(size, data, address)

    if (address) {
      this.tag = address.getTag()
    }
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

  setValid(valid: boolean) {
    this.valid = valid
  }

  setDirty(dirty: boolean) {
    this.dirty = dirty
  }
}

export { CacheBlock }
