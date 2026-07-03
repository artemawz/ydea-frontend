<script setup lang="ts">
import { extractSearchQuery } from '@/misc'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')
const lastQueryValid = ref(true)

function onSearch() {
  const query = extractSearchQuery(searchQuery.value)
  lastQueryValid.value = query.valid
  console.log(query)
}

function toLogin() {
  router.push('/login')
}

function toRegister() {
  router.push('/register')
}

function toDiscover() {
  router.push('/')
}
</script>

<template>
  <div id="header-wrapper">
    <RouterLink to="/" id="logo" class="logo-like">ydea!?</RouterLink>
    <div id="header-search-container">
      <input
        id="header-search-field"
        placeholder="Search for ydeas"
        type="text"
        v-model="searchQuery"
        :class="{ invalid: !lastQueryValid }"
      />
      <button id="header-search-btn" class="btn-secondary" @click="onSearch">Search</button>
    </div>
    <div id="header-buttons">
      <button class="btn-primary">I have an <span class="logo-like">ydea</span>!</button>
      <button class="btn-primary" @click="toLogin">Login</button>
      <button class="btn-primary" @click="toRegister">Register</button>
    </div>
  </div>
  <hr />
</template>

<style scoped>
#header-search-btn {
  max-width: fit-content;
}

#header-search-field {
  flex: 1;
}

#header-search-container {
  display: flex;
  flex-wrap: nowrap;
  justify-content: center;
  gap: 1.5rem;
  flex: 1;
  width: 35%;
}

* {
  font-family: 'ibm-plex-sans';
}

#header-wrapper {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  align-items: stretch;
  gap: 1.5rem;
  margin: 1rem;
}

#logo {
  text-align: center;
}

#header-wrapper > * {
  width: auto;
}

#header-wrapper input {
  min-height: 2rem;
}

#header-wrapper button {
  min-height: 2.4rem;
  flex: 1;
  /*width: auto;*/
}

#header-buttons {
  display: flex;
  flex-wrap: nowrap;
  gap: 1.5rem;
  text-wrap-mode: nowrap;
}

@media (min-width: 876px) {
  #header-wrapper {
    display: flex;
    flex-wrap: nowrap;
    flex-direction: row;
    justify-content: space-between;
    gap: 1.5rem;
  }
  #header-search-container {
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    gap: 1.5rem;
    flex: 1;
  }
  #header-search-field {
    flex: content;
    max-width: 50%;
  }
}

#logo {
  font-size: 2rem;
  color: white !important;
  text-decoration: none;
}
#logo:visited {
  color: white !important;
  text-decoration: none;
}

.logo-like {
  font-weight: 700;
  font-style: italic;
}
</style>
