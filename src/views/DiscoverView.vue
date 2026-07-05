<script setup lang="ts">
import { ideas } from '@/mockData'
import IdeaCard from '@/components/IdeaCard.vue'
import { ref } from 'vue'
import { extractSearchQuery } from '@/misc'

const searchQuery = ref('')
const lastQueryValid = ref(true)

function onSearch() {
  const query = extractSearchQuery(searchQuery.value)
  lastQueryValid.value = query.valid
  console.log(query)
}
</script>

<template>
  <div id="wrapper">
    <h1>Discover</h1>
    <div class="search">
      <input
        class="search"
        placeholder="Search for ydeas"
        type="text"
        v-model="searchQuery"
        :class="{ invalid: !lastQueryValid }"
      />
      <button class="search secondary" @click="onSearch">Search</button>
    </div>
    <div id="ideas">
      <IdeaCard v-for="idea in ideas" :key="idea.id" :data="idea" />
    </div>
  </div>
</template>

<style scoped>
div.search {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 90%;
  max-width: 1216px;
}

@media (min-width: 876px) {
  div.search {
    flex-direction: row;
  }
}

input.search {
  flex: 1;
  transition: border-color var(--base-transition-time) ease-in-out;
}

input.search:hover {
  border-color: var(--layer-3);
}

#wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

#ideas {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  max-width: 1216px;
}

h1 {
  text-align: center;
  margin-bottom: 0;
  font-family: 'ibm-plex-serif';
  font-weight: normal;
  font-size: 3rem;
}
</style>
