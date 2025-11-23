<script setup>
import { inject } from 'vue'

defineProps({
  producto: Object
})

const { addToCart } = inject('cartMethods')
</script>

<template>
  <div class="product-item">
    <div class="product-info">
      <h3 class="product-name">{{ producto.nombreProducto }}</h3>
      <p class="product-description">{{ producto.descripcion }}</p>
      <span class="product-price">{{ producto.precio }} €</span>
    </div>
    <div class="product-actions">
      <button class="btn-add" @click="addToCart(producto)">
        + Afegir
      </button>
    </div>
  </div>
</template>
