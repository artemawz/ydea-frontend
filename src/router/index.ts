import { createRouter, createWebHistory } from 'vue-router'

import DiscoverView from '@/views/DiscoverView.vue'
import RegisterView from '@/views/RegisterView.vue'
import LoginView from '@/views/LoginView.vue'
import CreateIdeaView from '@/views/CreateIdeaView.vue'
import ViewIdeaView from '@/views/ViewIdeaView.vue'
import ImprintView from '@/views/ImprintView.vue'
import ContactView from '@/views/ContactView.vue'
import AboutView from '@/views/AboutView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: DiscoverView },
    { path: '/discover', component: DiscoverView },
    { path: '/about', component: AboutView },
    { path: '/contact', component: ContactView },
    { path: '/imprint', component: ImprintView },
    { path: '/login', component: LoginView },
    { path: '/register', component: RegisterView },
    { path: '/create', component: CreateIdeaView },
    { path: '/idea/:id', component: ViewIdeaView },
    { path: '/:pathMatch(.*)*', component: NotFoundView },
  ],
})

export default router
