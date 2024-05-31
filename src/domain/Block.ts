import { Address } from './Address'

class Block {
  private size: number
  private data: number[] | null
  private address: Address | null
  private accesses: number[]

  constructor(
    size: number,
    data: number[] | null,
    address: Address | null,
    accesses: number[] = []
  ) {
    this.size = size
    this.data = data
    this.address = address
    this.accesses = accesses
  }

  getSize() {
    return this.size
  }

  getData() {
    return this.data
  }

  getAddress() {
    return this.address
  }

  setData(data: number[]) {
    this.data = data
  }

  setAddress(address: Address) {
    this.address = address
  }

  setDataByte(offset: number, byte: number) {
    if (this.data) {
      this.data[offset] = byte
    }
  }

  getDataByte(offset: number): number {
    if (this.data) {
      return this.data[offset]
    }
    return 0
  }

  addAccess(access: number) {
    this.accesses?.push(access)
  }

  getAccesses() {
    return this.accesses
  }
}

export { Block }
