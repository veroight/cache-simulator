import { Address } from './Address'

class Block {
  private size: number
  private data: number[] | null | [string, string]
  private address: Address | null

  constructor(size: number, data: number[] | null | [string, string], address: Address | null) {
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

  setData(data: number[] | [string, string]) {
    this.data = data
  }

  setAddress(address: Address) {
    this.address = address
  }
}

export { Block }
