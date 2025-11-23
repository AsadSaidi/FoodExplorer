<template>
  <div class="receptes-container">
    <h1 class="page-title">Receptes</h1>

    <div class="receptes-grid">
      <div
        v-for="recepta in Recpetes"
        :key="recepta.id"
        class="recepta-card"
        @click="seleccionarRecepta(recepta.id)"
      >
        <div class="card-image">
          <img :src="recepta.imgUrl" :alt="recepta.nomPlat" />
        </div>
        <div class="card-content">
          <h2 class="card-title">{{ recepta.nomPlat }}</h2>
          <p class="card-description">{{ recepta.descripcioPetita }}</p>
          <button class="btn-details">Veure detall →</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Recpetes } from '@/assets/db/recipes.js'
import { isArrayBufferView } from 'node:util/types'
import { useRouter } from 'vue-router'

const router = useRouter()

function seleccionarRecepta(id) {
  router.push(`/receptes/${id}`)  isArrayBufferView
  
}
</script>
