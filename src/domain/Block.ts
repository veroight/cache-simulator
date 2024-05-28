import { Address } from './Address'

class Block {
  private size: number
  private data: number[] | null
  private address: Address | null

  constructor(size: number, data: number[] | null, address: Address | null) {
    this.size = size
    this.data = data
    this.address = address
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
}

export { Block }
