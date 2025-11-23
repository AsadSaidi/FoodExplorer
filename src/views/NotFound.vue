<template>
  <div class="notfound-container">
    <div class="notfound-content">
      <h1 class="notfound-title">404</h1>
      <h2 class="notfound-subtitle">Pàgina no trobada</h2>
      <p class="notfound-text">
        Ho sentim, la pàgina que cerques no existeix.
      </p>
      <button class="btn-home" @click="goHome">
        Tornar a l'inici ara
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<style scoped>

</style>