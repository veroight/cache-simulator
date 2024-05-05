class PropertiesDTO {
  private addressSize: number
  private blockSize: number
  private blockNumber: number
  private cacheSize: number
  private associativity: number
  private replacementPolicy: string
  private writeHitPolicy: string
  private writeMissPolicy: string

  constructor(
    addressSize: number,
    blockSize: number,
    blockNumber: number,
    cacheSize: number,
    associativity: number,
    replacementPolicy: string,
    writeHitPolicy: string,
    writeMissPolicy: string
  ) {
    this.addressSize = addressSize
    this.blockSize = blockSize
    this.blockNumber = blockNumber
    this.cacheSize = cacheSize
    this.associativity = associativity
    this.replacementPolicy = replacementPolicy
    this.writeHitPolicy = writeHitPolicy
    this.writeMissPolicy = writeMissPolicy
  }

  getAddressSize() {
    return this.addressSize
  }

  getBlockSize() {
    return this.blockSize
  }

  getBlockNumber() {
    return this.blockNumber
  }

  getCacheSize() {
    return this.cacheSize
  }

  getAssociativity() {
    return this.associativity
  }

  getReplacementPolicy() {
    return this.replacementPolicy
  }

  getWriteHitPolicy() {
    return this.writeHitPolicy
  }

  getWriteMissPolicy() {
    return this.writeMissPolicy
  }

  getOffsetBits() {
    return Math.log2(this.blockSize)
  }

  getNumSets() {
    return this.blockNumber / this.associativity
  }

  getIndexBits() {
    return Math.log2(this.getNumSets())
  }

  getAddressBits() {
    return this.addressSize - this.getOffsetBits()
  }

  getTagBits() {
    return this.getAddressBits() - this.getIndexBits()
  }
}

export { PropertiesDTO }
