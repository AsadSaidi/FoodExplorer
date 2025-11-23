<script setup>
import { inject } from 'vue'

defineProps({
  item: Object
})

const { removeFromCart } = inject('cartMethods')
</script>

<template>
  <div class="cart-item">
    <div class="cart-item-info">
      <div class="cart-item-name">{{ item.nombreProducto }}</div>
      <div class="cart-item-price">{{ item.precio }} €</div>
    </div>
    <button class="btn-remove" @click="removeFromCart(item.id)">
      🗑️
    </button>
  </div>
</template>
