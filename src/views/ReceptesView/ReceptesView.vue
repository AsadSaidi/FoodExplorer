<template>
  <h1>Receptes</h1>
  <div v-for="recepta in Recpetes" :key="recepta.id" class="mb-4 border p-4 rounded">
    <RouterLink :to="`/Receptes/${recepta.id}`" class="text-blue-600 font-bold">
      {{ recepta.nomPlat }}
    </RouterLink>
    <p>{{ recepta.descripcioPetita }}</p>
    <router-view></router-view>
  </div>
</template>

<script setup>
import { Recpetes } from '@/assets/db/recipes.js'
</script>
