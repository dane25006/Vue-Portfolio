<template>
  <div class="page">
    <h1>Projects</h1>
    <ul>
      <li v-for="project in projects" :key="project.id">
        <RouterLink :to="`/projects/${project.id}`">
          {{ project.title }}
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const projects = ref([
  { id: 1, title: 'Stockroom Inventory App' },
  { id: 2, title: 'HR Retention Dashboard' },
  { id: 3, title: 'Restaurant Management System' },
])
</script>