<script setup lang="ts">
import { extractSearchQuery } from '@/misc'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div id="wrapper">
    <div id="links">
      <RouterLink to="/" id="logo" class="logo-like">ydea!?</RouterLink>
      <RouterLink to="/discover" class="link">Discover</RouterLink>
      <RouterLink to="/about" class="link">About</RouterLink>
      <RouterLink to="/contact" class="link">Contact</RouterLink>
    </div>
    <div id="buttons">
      <button class="primary" @click="router.push('/create')">
        I have an <span class="logo-like">ydea</span>!
      </button>
      <button class="primary" @click="router.push('/login')">Login</button>
      <button class="primary" @click="router.push('/register')">Register</button>
    </div>
  </div>
  <hr />
</template>

<style scoped>
.link {
  position: relative;
  top: 0.05rem;
}

#links {
  display: flex;
  margin-right: auto;
  gap: 1.5rem;
  align-items: center;
}

* {
  font-family: 'ibm-plex-sans';
}

#wrapper {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  align-items: stretch;
  gap: 1.5rem;
  margin: 1rem;
}

@media (min-width: 876px) {
  #wrapper {
    display: flex;
    flex-wrap: nowrap;
    flex-direction: row;
    justify-content: space-between;
    gap: 1.5rem;
  }
}

#logo {
  font-size: 2rem;
  text-decoration: none;
}

a {
  color: white !important;
}

a:visited {
  color: white !important;
}

#wrapper button {
  min-height: 2.4rem;
  flex: 1;
  /*width: auto;*/
}

#buttons {
  display: flex;
  flex-wrap: nowrap;
  gap: 1.5rem;
  text-wrap-mode: nowrap;
}

.logo-like {
  font-weight: 700;
  font-style: italic;
}
</style>
