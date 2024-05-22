import { PropertiesDTO } from './dtos/PropertiesDTO'

export interface JsonData {
  // Define the shape of JSON data
  [key: string]: any
}

abstract class JsonFile {
  private data: JsonData

  constructor() {
    this.data = {}
  }

  isDataValid(): boolean {
    return true
  }

  getData(): JsonData {
    return this.data
  }

  async readFromFile(file: any): Promise<any> {
    console.log('READ FROM FILE - START')
    if (!file || file.type !== 'application/json') throw new Error('error.file_not_supported')

    const reader = new FileReader()
    const fileContent: string = await new Promise((resolve, reject) => {
      reader.onload = (e: any) => {
        console.log('READ FROM FILE - ONLOAD')
        resolve(e.target.result)
      }
      reader.onerror = (error) => {
        reject(error)
      }
      reader.readAsText(file)
    })

    this.data = JSON.parse(fileContent)

    console.log('READ FROM FILE - END')
  }
}

export class PropertiesFile extends JsonFile {
  async readFromFile(file: any): Promise<any> {
    await super.readFromFile(file)

    if (this.isDataValid()) {
      return this.getProperties()
    }
  }

  isDataValid(): boolean {
    // implement validation logic here
    // for example, check for required fields, data types, etc...

    // TODO: missing some validations!!

    const data = this.getData()

    if (!data || !data.properties) throw new Error('error.properties_file.invalid_structure')

    if (data.properties.address_size < 0 || data.properties.address_size > 32) {
      throw new Error('Invalid JSON structure: Invalid address size')
    }

    if (data.properties.block_size < 0 || data.properties.block_size > 32) {
      throw new Error('Invalid JSON structure: Invalid block size')
    }

    if (data.properties.num_blocks < 0 || data.properties.num_blocks > 32) {
      throw new Error('Invalid JSON structure: Invalid number of blocks')
    }

    if (data.properties.associativity < 1 || data.properties.associativity > 8) {
      throw new Error('Invalid JSON structure: Invalid associativity')
    }

    // if (data.properties.replacement !== 'FIFO' && data.properties.replacement !== 'LRU') {
    //   throw new Error('Invalid JSON structure: Invalid replacement policy')
    // }
    return true
  }

  getProperties(): PropertiesDTO {
    return new PropertiesDTO(
      this.getData().properties.address_size,
      this.getData().properties.block_size,
      this.getData().properties.num_blocks,
      this.getData().properties.associativity,
      this.getData().properties.replacement,
      this.getData().properties.write_hit,
      this.getData().properties.write_miss
    )
  }
}
