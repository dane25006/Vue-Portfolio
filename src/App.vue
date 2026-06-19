<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <RouterLink to="/projects">Projects</RouterLink>
  </nav>
  <RouterView />
</template>

<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue';

</script>
<style>
.router-link-active {
  font-weight: bold;
  color: hotpink;
}
</style>