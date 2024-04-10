class Address {
  private address: number
  private width: number
  private nBitsOffset: number
  private nBitsIndex: number
  private nBitsTag: number

  constructor(address: number, width: number, nBitsOffset: number, nBitsIndex: number) {
    this.address = address
    this.width = width
    this.nBitsOffset = nBitsOffset
    this.nBitsIndex = nBitsIndex
    this.nBitsTag = width - nBitsOffset - nBitsIndex
  }

  getAddress() {
    return this.address
  }

  getBlockAddress() {
    // tag + index
    return this.address >>> this.nBitsOffset
  }

  getTag() {
    // tag
    return this.address >>> (this.nBitsOffset + this.nBitsIndex)
  }

  getIndex() {
    // index
    return (this.address >>> this.nBitsOffset) & ((1 << this.nBitsIndex) - 1)
  }

  getOffset() {
    // offset
    return this.address & ((1 << this.nBitsOffset) - 1)
  }

  getWidth() {
    return this.width
  }

  getNBitsOffset() {
    return this.nBitsOffset
  }

  getNBitsIndex() {
    return this.nBitsIndex
  }

  getNBitsTag() {
    return this.nBitsTag
  }
}

abstract class Block {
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
}

export { Block, Address }
