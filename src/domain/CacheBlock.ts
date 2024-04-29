import { Block } from './Block'
import { Address } from './Address'

class CacheBlock extends Block {
  private valid: boolean = false
  private dirty: boolean = false
  private accesses: number[] | null = null
  private creationTime: number = Date.now() // "creation" only appens when data is written
  private lastAccessTime: number = Date.now()

  constructor(data: number[] | null | [string, string], size: number, address: Address | null) {
    super(size, data, address)

    // if (address) {
    //   this.tag = address.getTag()
    // }
    this.accesses = []

    if (data) {
      this.creationTime = Date.now()
      this.lastAccessTime = Date.now()
    }
  }

  getTag() {
    return super.getAddress()?.getTag()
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

  setData(data: number[] | [string, string]) {
    super.setData(data)
    this.creationTime = Date.now()
  }

  setAddress(address: Address) {
    super.setAddress(address)
  }

  setLastAccess() {
    this.lastAccessTime = Date.now()
  }

  getLastAccessTime() {
    return this.lastAccessTime
  }

  getCreationTime() {
    return this.creationTime
  }
}

export { CacheBlock }
