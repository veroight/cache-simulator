import MemoryAccess from '@/components/MemoryAccess.vue'
import { PropertiesDTO } from './dtos/PropertiesDTO'
import { MemoryAccessDTO, type Access } from './dtos/MemoryAccessDTO'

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
    return false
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

export class PropertiesAndInstructionsFile extends JsonFile {
  async readFromFile(file: any): Promise<boolean> {
    await super.readFromFile(file)
    console.log('READ FROM FILE - PROPERTIES AND INSTRUCTIONS')
    console.log(this.getData())
    return this.isDataValid()
  }

  isDataValid(): boolean {
    // implement validation logic here
    // for example, check for required fields, data types, etc...

    // TODO: missing some validations!!

    return true
    const data = this.getData()

    // todo - add validations in dto

    if (!data) throw new Error('error.properties_file.invalid_structure')

    if (data.properties) {
      if (data.properties.addressSize < 0 || data.properties.addressSize > 32) {
        throw new Error('Invalid JSON structure: Invalid address size')
      }

      if (data.properties.blockSize < 0 || data.properties.blockSize > 32) {
        throw new Error('Invalid JSON structure: Invalid block size')
      }

      if (data.properties.blockNumber < 0 || data.properties.blockNumber > 32) {
        throw new Error('Invalid JSON structure: Invalid number of blocks')
      }

      if (data.properties.associativity < 1 || data.properties.associativity > 8) {
        throw new Error('Invalid JSON structure: Invalid associativity')
      }

      if (
        data.properties.replacementPolicy !== 'FIFO' &&
        data.properties.replacementPolicy !== 'LRU' &&
        data.properties.replacementPolicy !== 'Random'
      ) {
        throw new Error('Invalid JSON structure: Invalid replacement policy')
      }

      if (
        data.properties.writeHitPolicy !== 'WriteBack' &&
        data.properties.writeHitPolicy !== 'WriteThrough'
      ) {
        throw new Error('Invalid JSON structure: Invalid write hit policy')
      }

      if (
        data.properties.writeMissPolicy !== 'WriteAllocate' &&
        data.properties.writeMissPolicy !== 'WriteNoAllocate'
      ) {
        throw new Error('Invalid JSON structure: Invalid write miss policy')
      }
    }

    if (data.instructions) {
      // todo - add validations in dto
    }

    return true
  }

  getProperties(): PropertiesDTO | null {
    if (!this.getData().properties) return null
    return new PropertiesDTO(
      this.getData().properties.addressSize,
      this.getData().properties.blockSize,
      this.getData().properties.blockNumber,
      this.getData().properties.associativity,
      this.getData().properties.replacementPolicy,
      this.getData().properties.writeHitPolicy,
      this.getData().properties.writeMissPolicy
    )
  }

  getInstructions(): MemoryAccessDTO {
    const memoryAccessDTO = new MemoryAccessDTO()
    this.getData().instructions.operations.forEach((access: Access) => {
      memoryAccessDTO.addOperation(
        access.address,
        access.operation,
        access.isDma,
        access.byteToWrite
      )
    })

    return memoryAccessDTO
  }
}
