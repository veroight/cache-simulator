class Address {
  private address: number
  private width: number

  constructor(address: number, width: number) {
    this.address = address
    this.width = width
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
  private data: number[] | null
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

  getAdress() {
    return this.address
  }
}

export { Block, Address }
