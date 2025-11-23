<script setup>
import { RouterLink, RouterView } from 'vue-router'
import './assets/App.css'  // Importar aquí para que sea global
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

