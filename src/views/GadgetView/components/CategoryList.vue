<script setup>
import { inject } from 'vue'
import ProductItem from './ProductItem.vue'

const productos = inject('productos')
</script>

<template>
  <div class="category-container">
    <h2 class="category-title">Gadgets disponibles</h2>
    <div class="products-grid">
      <ProductItem
        v-for="producto in productos"
        :key="producto.id"
        :producto="producto"
      />
    </div>
  </div>
</template>
