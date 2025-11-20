<template>
  <div v-if="recepta">
    <h1 class="text-3xl font-bold mb-2">{{ recepta.nomPlat }}</h1>
    <img :src="recepta.imgUrl" alt="" class="mb-4 w-64" />
    <p>{{ recepta.descripcioPetita }}</p>

    <h2 class="text-xl font-semibold mt-4">Ingredients:</h2>
    <ul>
      <li v-for="ing in recepta.ingredients" :key="ing">{{ ing }}</li>
    </ul>

    <h2 class="text-xl font-semibold mt-4">Pas a pas:</h2>
    <ul>
      <li v-for="pas in recepta.pasAPas" :key="pas">{{ pas }}</li>
    </ul>
  </div>
  <p v-else>No s'ha trobat la recepta.</p>
</template>

<script setup>
import { Recpetes } from '@/assets/db/recipes.js'
import { useRoute } from 'vue-router'

const route = useRoute()
const receptaId = parseInt(route.params.id)
const recepta = Recpetes.find((r) => r.id === receptaId)
</script>
