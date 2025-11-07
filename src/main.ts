/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

import axios from 'axios'

// Composables
import { createApp } from 'vue'

// Plugins
import { registerPlugins } from '@/plugins'
import {createPinia} from 'pinia'
// Components
import App from './App.vue'

// Styles
import 'unfonts.css'

axios.defaults.baseURL = 'http://localhost:8000/api/admin/'
axios.defaults.withCredentials = true // because of the auth cookie

const pinia = createPinia()

const app = createApp(App)

registerPlugins(app)
app.use(pinia)
app.mount('#app')
