<script setup>
import { inject } from 'vue'
import CartItem from './CartItem.vue'

const { cart, total, clearCart } = inject('cartMethods')
</script>

<template>
  <div class="cart">
    <h2 class="cart-title">🛒 Carret</h2>

    <div v-if="cart.length === 0" class="cart-empty">
      <div class="cart-empty-icon">🛒</div>
      <p class="cart-empty-text">El carret està buit</p>
    </div>

    <div v-else>
      <div class="cart-items">
        <CartItem
          v-for="(item, index) in cart"
          :key="index"
          :item="item"
          :index="index"
        />

      </div>

      <div class="cart-summary">
        <div class="cart-total">
          <span>Total:</span>
          <span class="cart-total-amount">{{ total }} €</span>
        </div>
        <p class="cart-count">{{ cart.length }} article(s)</p>
        <button class="btn-clear" @click="clearCart">
          🗑️ Buida carret
        </button>
      </div>
    </div>
  </div>
</template>
