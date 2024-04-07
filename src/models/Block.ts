class Address {
  private address: number

  constructor(address: number) {
    this.address = address
  }

  getAddress() {
    return this.address
  }

  getBlockAddress() {
    return this.address
  }

  getTag() {
    return this.address
  }

  getIndex() {
    return this.address
  }

  getOffset() {
    return this.address
  }
}

abstract class Block {
  private size: number
  private data: number[]
  private address: Address

  constructor(size: number, data: number[], address: Address) {
    this.size = size
    this.data = data
    this.address = address
  }
}

export { Block, Address }
