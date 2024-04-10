import { Address } from './Address'

abstract class Block {
  private size: number
  private data: number[]
  private address: Address

  constructor(size: number, data: number[], address: Address) {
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
}

export { Block }
