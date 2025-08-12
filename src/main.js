import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import ContactList from './components/ContactList.vue'
import ContactDetail from './components/ContactDetail.vue'
import ContactForm from './components/ContactForm.vue'
import EditContact from './components/EditContact.vue'

const routes = [
  { path: '/', component: ContactList },
  { path: '/contact/:id', component: ContactDetail },
  { path: '/new', component: ContactForm },
  { path: '/edit/:id', component: EditContact }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
