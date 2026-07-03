<script setup lang="ts">
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <hr />
  <p>
    <small>
      &copy; artemawz {{ currentYear }} &CenterDot; Made by a
      <a href="https://de.wikipedia.org/wiki/Furry">furry</a>
    </small>
  </p>
</template>

<style scoped>
p {
  text-align: center;
}
</style>
