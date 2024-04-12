class Statistics {
  private hits: number
  private misses: number

  constructor() {
    this.hits = 0
    this.misses = 0
  }

  incrementHits() {
    this.hits++
  }

  incrementMisses() {
    this.misses++
  }

  getHits() {
    return this.hits
  }

  getMisses() {
    return this.misses
  }

  getHitRate() {
    return this.hits / (this.hits + this.misses)
  }

  getMissRate() {
    return this.misses / (this.hits + this.misses)
  }
}

export { Statistics }
