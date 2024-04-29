class PropertiesDTO {
  private addressSize: number
  private blockSize: number
  private blockNumber: number
  private cacheSize: number
  private associativity: number
  private replacementPolicy: string
  private writePolicy: string
  private writeMiss: string

  constructor(
    addressSize: number,
    blockSize: number,
    blockNumber: number,
    cacheSize: number,
    associativity: number,
    replacementPolicy: string,
    writePolicy: string,
    writeMiss: string
  ) {
    this.addressSize = addressSize
    this.blockSize = blockSize
    this.blockNumber = blockNumber
    this.cacheSize = cacheSize
    this.associativity = associativity
    this.replacementPolicy = replacementPolicy
    this.writePolicy = writePolicy
    this.writeMiss = writeMiss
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

  getWritePolicy() {
    return this.writePolicy
  }

  getWriteMiss() {
    return this.writeMiss
  }
}

export { PropertiesDTO }
