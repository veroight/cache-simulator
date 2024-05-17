import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'

// @ts-ignore
import Aura from '@/presets/aura'

const app = createApp(App)

app.use(PrimeVue, {
  unstyled: true,
  pt: Aura
})

app.use(router)

app.mount('#app')

// import { Simulator } from './models/Simulator'
// import { Instruction } from './models/Instruction'
// import { Address } from './models/Block'
// import { CacheL1, Associativity } from './models/Cache'
// import { WriteAllocate } from './models/Policies'
// import { MainMemory } from './models/MainMemory'

// const instructions = [
//   new Instruction('READ', new Address(0, 4)),
//   new Instruction('WRITE', new Address(1, 4))
// ]

// const cacheL1 = new CacheL1(32, new WriteAllocate(), new WriteAllocate(), Associativity.FOUR_WAY, 4)

// const mainMemory = new MainMemory(1024)

// const s1 = new Simulator(instructions, cacheL1, mainMemory)

// // s1.run()

// cacheL1.display()
