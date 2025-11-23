<template>
  <div class="receptes-container" v-if="recepta">
    <button class="btn-back" @click="tornarEnrere">← Tornar</button>
    
    <div class="detail-content">
      <div class="detail-image">
        <img :src="recepta.imgUrl" :alt="recepta.nomPlat" />
      </div>
      
      <div class="detail-info">
        <h1 class="detail-title">{{ recepta.nomPlat }}</h1>
        <p class="detail-description">{{ recepta.descripcioPetita }}</p>

        <div class="section">
          <h2 class="section-title">Ingredients:</h2>
          <ul class="ingredients-list">
            <li v-for="ing in recepta.ingredients" :key="ing">
              <span class="bullet">•</span> {{ ing }}
            </li>
          </ul>
        </div>

        <div class="section">
          <h2 class="section-title">Pas a pas:</h2>
          <ol class="steps-list">
            <li v-for="pas in recepta.pasAPas" :key="pas">{{ pas }}</li>
          </ol>
        </div>
      </div>
    </div>
  </div>
  
  <div class="receptes-container" v-else>
    <p class="error-message">No s'ha trobat la recepta.</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Receptes } from '@/assets/db/recipes.js'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const recepta = computed(() => {
  const receptaId = parseInt(route.params.id)
  return Receptes.find((r) => r.id === receptaId)
})

function tornarEnrere() {
  router.push('/receptes')
}

</script>
