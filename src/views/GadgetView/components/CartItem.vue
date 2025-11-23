<template>
  <div class="cart-item">
    <div>
      {{ item.nombreProducto }} - {{ item.precio }} €
    </div>
    <button @click="removeFromCartByIndex(index)">🗑️</button>
  </div>
</template>

<script setup>
import { inject } from 'vue'
defineProps({
  item: Object,
  index: Number
})

const { removeFromCartByIndex } = inject('cartMethods')
</script>

