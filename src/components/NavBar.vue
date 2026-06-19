<template>
  <RouterLink to="/">Home</RouterLink>
  <RouterLink to="/about">About</RouterLink>
  <RouterLink to="/projects">Projects</RouterLink>

 
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";
</script>

 <style scoped>
    .router-link-active {
      color: hotpink;
      font-weight: bold;
    }
  </style>