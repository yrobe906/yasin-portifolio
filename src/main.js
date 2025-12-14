// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'  // Add this import
import './style.css'

createApp(App)
  .use(router)  // Add this line
  .mount('#app')