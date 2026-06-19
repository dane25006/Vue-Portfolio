<template>
  <div class="page">
    <RouterLink to="/projects">← Back to Projects</RouterLink>
    <h1 v-if="project">{{ project.title }}</h1>
    <p v-if="project">{{ project.description }}</p>
    <p v-else>Project not found.</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const projects = [
  { id: '1', title: 'Booking Trip app', description: 'Developed a booking t-rip app Built frontend using ReactJS and Typescript and backend with laravel. Managed and structured data using MySQL. Designed responsive UI/UX for better user experience' },
  { id: '2', title: 'Telegram chatbot', description: 'A Telegram chatbot that provides users with real-time information, interactive features, and personalized responses based on their queries.' },
  { id: '3', title: 'Flask List App', description: 'A web application built with Flask that allows users to create and manage lists laptop, such as to-do lists or shopping lists, with a MySQL database for data storage.' },
]

const project = computed(() =>
  projects.find(p => p.id === route.params.id)
)
</script>
