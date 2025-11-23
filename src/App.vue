<script setup>
import { RouterLink, RouterView } from 'vue-router'
import './assets/App.css'
import { products } from './assets/db/products';
import { app } from './main';
import { ref, computed, provide } from 'vue';

app.provide('products', products)

const cart = ref([])

function addToCart(product) {
  cart.value.push(product)
}

function clearCart() {
  cart.value = []
}

function removeFromCart(productId) {
  cart.value = cart.value.filter(item => item.id !== productId)
}

const total = computed(() =>
  cart.value.reduce((sum, item) => sum + item.precio, 0).toFixed(2)

)

provide('productos', products)

provide('cartMethods', {
  cart,
  addToCart,
  removeFromCart,
  total,
  clearCart
})
</script>

<template>
  <div>
    <nav class="navbar">
      <div class="nav-container">
        <h1 class="logo">FoodExplorer</h1>
        <ul class="nav-menu">
          <li>
            <RouterLink to="/" class="nav-link">Inici</RouterLink>
          </li>
          <li>
            <RouterLink to="/Receptes" class="nav-link">Receptes</RouterLink>
          </li>
          <li>
            <RouterLink to="/Gadgets" class="nav-link">GadgetShop</RouterLink>
          </li>
        </ul>
      </div>
    </nav>
    <router-view />
  </div>
</template>

