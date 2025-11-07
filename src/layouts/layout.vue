<script setup lang="ts">
  import axios from 'axios'
  import { onMounted } from 'vue'
  import router from '@/router'
  import {useAppStore} from "@/stores/app.ts";

  const {setUser} = useAppStore();

  onMounted(async () => {
    try {
      const response = await axios.get('user')
      setUser(response.data)

    } catch (error) {
      await router.push('/login')
      console.error(error)
    }
  })

</script>

<template>
  <v-app>
    <Nav />
    <div class="container-fluid">
      <div class="row">
        <Menu />
        <main class="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <div class="table-responsive small">
            <router-view />
          </div>
        </main>
      </div>
    </div>
  </v-app>
</template>

<style scoped>

</style>
