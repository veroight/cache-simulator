<script setup lang="ts">
import { CacheSet } from '@/domain/Cache'

const props = defineProps<{
  associativity: number
  sets: CacheSet[]
}>()
</script>
<template>
  <div class="cache">
    <h1 class="green">Cache L1</h1>
    <h2>Associativity: {{ props.associativity }}</h2>

    <table class="main-table">
      <thead>
        <tr>
          <th>Set</th>
          <th>Blocks</th>
          <th colspan="-2">asd</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="set in props.sets" :key="set.getIndex()">
          <td>Set {{ set.getIndex() }}</td>
          <td>
            <table class="sub-table">
              <tbody>
                <tr v-for="block in set.getBlocks()" :key="block.getTag()">
                  <td>{{ block.getTag() }}</td>
                  <td>{{ block.getValid() }}</td>
                  <td>{{ block.getDirty() }}</td>
                  <td>{{ block.getData() }}</td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>

    <table class="main-table">
      <thead>
        <tr>
          <th colspan="2">Set</th>
          <th>Blocks</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="set in props.sets" :key="set.getIndex()">
          <td>Set {{ set.getIndex() }}</td>
          <td>
            <tbody>
              <tr v-for="block in set.getBlocks()" :key="block.getTag()">
                <td>{{ block.getTag() }}</td>
                <td>{{ block.getValid() }}</td>
                <td>{{ block.getDirty() }}</td>
                <td>{{ block.getData() }}</td>
              </tr>
            </tbody>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.cache {
  padding: 16px; /* Espaço ao redor da tabela dentro do contêiner .cache */
}

h1.green {
  text-align: center;
  color: green; /* ou a cor exata do texto do cabeçalho */
}

table {
  width: 100%;
  border-collapse: collapse; /* Remover espaçamento entre bordas das células */
  text-align: left;
  margin-top: 16px; /* Espaço acima da tabela */
  background-color: #ffa07a; /* Cor de fundo da área ao redor da tabela */
}

table thead {
  background-color: #d3d3d3; /* Cor de fundo do cabeçalho */
}

table thead th {
  border: 1px solid black;
}

table td,
table th {
  border: 1px solid black;
  padding: 8px; /* Espaço dentro das células */
}

/* Estilos adicionais para o cabeçalho e título da tabela */
table th {
  background-color: #f9c0c0; /* Cor de fundo das células do cabeçalho */
  color: black; /* Cor do texto do cabeçalho */
}

/* Estilos para o rodapé caso exista */
table tfoot td {
  background-color: #d3d3d3; /* Cor de fundo do rodapé */
  border: 1px solid black;
}
</style>
