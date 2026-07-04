<script setup lang="ts">
import { ideas } from '@/mockData'
import type { Idea } from '@/types'
import { ref } from 'vue'

const props = defineProps<{
  data: Idea
}>()
const idea: Idea = props.data
const ideaIsSaved = ref(true)
</script>

<template>
  <div id="main">
    <h3>{{ idea.title }}</h3>
    <div class="infogroup">
      <p class="info" id="searching" :hidden="!idea.searchingForOtherDevelopers">
        searching for other developers
      </p>
      <p id="tags">
        <span class="info" v-for="(value, index) in idea.tags" :key="index">{{
          index == 0 ? value : ` · ${value}`
        }}</span>
      </p>
    </div>
    <p id="description">{{ idea.description }}</p>
    <div class="infogroup" id="postinfo">
      <p class="info">
        Posted by <span id="posted-by">{{ idea.postedBy ?? 'Anonymous' }}</span> on
        <span id="posted-at">{{ idea.postedAt.toLocaleDateString() }}</span>
      </p>
      <p class="info">
        Last modification by
        <span id="modified-by">{{ idea.lastModifiedBy ?? 'Anonymous' }}</span> on
        <span id="modified-at">{{ idea.lastModifiedAt.toLocaleDateString() }}</span>
      </p>
    </div>
    <div id="all-buttons">
      <button
        class="primary"
        :class="{ positive: ideaIsSaved }"
        @click="ideaIsSaved = !ideaIsSaved"
      >
        <!-- TODO: Implement post saving logic -->
        {{ ideaIsSaved ? 'Saved! Click to unsave' : 'Save' }}
      </button>
      <div id="edit-buttons">
        <button class="primary negative">Delete with code</button>
        <button class="primary">Edit with code</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
h3 {
  font-family: 'ibm-plex-serif';
  font-weight: normal;
  font-size: 1.25rem;
}

#main {
  background-color: var(--layer-auto);
  border: 1px solid var(--layer-auto);
  border-radius: var(--btn-radius);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 384px;
  transition: border-color var(--base-transition-time) ease-in-out;
}

#main:hover {
  border-color: var(--layer-3);
}

#main * {
  margin: 0;
}

#all-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: auto;
}

#edit-buttons {
  display: flex;
  gap: 1rem;
}

#edit-buttons > button {
  flex: 1;
  text-wrap-mode: nowrap;
}

.info {
  color: var(--text-muted);
}

.infogroup {
  display: flex;
  flex-direction: column;
  gap: 0;
}

#searching {
  text-decoration: underline;
  font-style: italic;
}

#postinfo {
  margin-bottom: 0.4rem;
}
</style>
