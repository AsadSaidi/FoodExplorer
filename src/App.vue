<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav>
    <h1>FoodExplorer</h1>
    <ul>
      <li>
        <RouterLink to="/">Inici</RouterLink>
      </li>
      <li>
        <RouterLink to="/Receptes">Receptes</RouterLink>
      </li>
      <li>
        <RouterLink to="/Gadgets">GadgetShop</RouterLink>
      </li>
    </ul>
  </nav>
  <router-view />
</template>

<style scoped></style>
