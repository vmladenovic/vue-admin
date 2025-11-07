<script setup lang="ts">
  import axios from 'axios'
  import router from '@/router'
  import {useAppStore} from "@/stores/app.ts";

  const appStore = useAppStore();
  const {user} = storeToRefs(appStore);

  async function logOut () {
    await axios.post('logout')
    await router.push('/login')
  }
</script>

<template>
  <header
    class="navbar sticky-top bg-dark flex-md-nowrap p-0 shadow"
  >
    <a
      class="navbar-brand col-md-3 col-lg-2 me-0 px-3 fs-6 text-white"
      href="#"
    >Welcome to the Admin App</a>
    <nav class="my-2 my-md-0 mr-md-3">
      <router-link class="p-2 text-white text-decoration-none" href="#" to="/profile">{{ user.first_name }} {{ user.last_name }}</router-link>
      <a class="p-2 text-white text-decoration-none" href="#" @click="logOut">Sign out</a>
    </nav>
  </header>
</template>
