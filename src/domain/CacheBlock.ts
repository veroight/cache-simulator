import { Block } from './Block'
import { Address } from './Address'

class CacheBlock extends Block {
  private tag: number | null = null
  private valid: boolean = false
  private dirty: boolean = false
  private accesses: number[] | null = null

  constructor(data: number[] | null | [string, string], size: number, address: Address | null) {
    super(size, data, address)

    if (address) {
      this.tag = address.getTag()
    }
    this.accesses = []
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

  addAccess(access: number) {
    this.accesses?.push(access)
  }

  getAccesses() {
    return this.accesses
  }
}

export { CacheBlock }
