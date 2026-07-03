<script setup lang="ts">
import PageHeader from './components/PageHeader.vue'
import PageFooter from './components/PageFooter.vue'
</script>

<template>
  <div id="app-wrapper">
    <header>
      <PageHeader />
    </header>
    <main id="app-main">
      <RouterView />
    </main>
    <footer>
      <PageFooter />
    </footer>
  </div>
</template>

<style scoped>
#app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100%;
}
#app-main {
  flex: 1;
  padding: 1rem;
}
</style>
