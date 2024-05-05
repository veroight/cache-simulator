<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'
import { ref } from 'vue'

const addressSize = ref(6)
const blockSize = ref(8)
const blockNumber = ref(8)
const cacheSize = ref(0)
const associativity = ref(2)
const replacement = ref('FIFO')
const writeHit = ref('WriteBack')
const writeMiss = ref('WriteAllocate')

const emit = defineEmits(['properties'])

const blockSizeOptions = [
  { value: 1, text: '1 bytes' },
  { value: 2, text: '2 bytes' },
  { value: 4, text: '4 bytes' },
  { value: 8, text: '8 bytes' },
  { value: 16, text: '16 bytes' },
  { value: 32, text: '32 bytes' }
]

const blockNumberOptions = [
  { value: 1, text: '1 block' },
  { value: 2, text: '2 blocks' },
  { value: 4, text: '4 blocks' },
  { value: 8, text: '8 blocks' },
  { value: 16, text: '16 blocks' },
  { value: 32, text: '32 blocks' }
]

//todo usar enum para associativity

const update = () => {
  const props = new PropertiesDTO(
    addressSize.value,
    blockSize.value,
    blockNumber.value,
    cacheSize.value,
    associativity.value,
    replacement.value,
    writeHit.value,
    writeMiss.value
  )
  console.log('update')

  // validate properties
  //calculate tag, index, offset

  const nBitsOffset = Math.log2(blockSize.value)
  const nSets = blockNumber.value / associativity.value
  const nBitsIndex = Math.log2(nSets)
  const nBitsTag = addressSize.value - nBitsOffset - nBitsIndex

  console.log('nBitsTag', nBitsTag)
  console.log('nBitsIndex', nBitsIndex)
  console.log('nBitsOffset', nBitsOffset)

  if (nBitsTag < 0) {
    alert('Invalid properties')
    return
  }

  if (blockNumber.value % associativity.value !== 0) {
    alert('Invalid properties')
    return
  }

  emit('properties', props)
}
</script>
<template>
  <div class="props">
    <table>
      <tbody>
        <tr>
          <th>Address Width:</th>
          <td>
            <input type="text" v-model="addressSize" />
          </td>
        </tr>
        <tr>
          <th>Block Size:</th>
          <td>
            <select v-model="blockSize">
              <option v-for="option in blockSizeOptions" :key="option.value" :value="option.value">
                {{ option.text }}
              </option>
            </select>
          </td>
        </tr>
        <tr>
          <th>Block Number:</th>
          <td>
            <select v-model="blockNumber">
              <option
                v-for="option in blockNumberOptions"
                :key="option.value"
                :value="option.value"
              >
                {{ option.text }}
              </option>
            </select>
          </td>
        </tr>
        <!-- <tr>
        <th>Cache Size:</th>
        <td>
          <input type="text" v-model="cacheSize" />
        </td>
      </tr> -->
        <tr>
          <th>Associativity:</th>
          <td>
            <input type="radio" id="one" name="associativity" value="1" v-model="associativity" />
            <label for="one">1</label>
            <input type="radio" id="two" name="associativity" value="2" v-model="associativity" />
            <label for="two">2</label>
            <input type="radio" id="four" name="associativity" value="4" v-model="associativity" />
            <label for="four">4</label>
            <input type="radio" id="eight" name="associativity" value="8" v-model="associativity" />
            <label for="eight">8-way</label>
          </td>
        </tr>
        <tr>
          <th>Replacement:</th>
          <td>
            <select v-model="replacement">
              <option value="LRU">LRU</option>
              <option value="FIFO">FIFO</option>
              <option value="Random">Random</option>
            </select>
          </td>
        </tr>
        <tr>
          <th>Write Hit:</th>
          <td>
            <select v-model="writeHit">
              <option value="WriteBack">Write back</option>
              <option value="WriteThrough">Write through</option>
            </select>
          </td>
        </tr>
        <tr>
          <th>Write Miss:</th>
          <td>
            <select v-model="writeMiss">
              <option value="WriteAllocate">Write-allocate</option>
              <option value="WriteNoAllocate">No Write-allocate</option>
            </select>
          </td>
        </tr>
      </tbody>
    </table>
    <button @click="update()">Reset</button>
  </div>
</template>
<style scoped>
.props {
  margin-bottom: 20px;
}
</style>
