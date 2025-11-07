<script setup lang="ts">
  import axios from 'axios'
  import router from '@/router'

  const data = reactive({
    email: '',
    password: '',
  })

  async function submit () {
    try {
      await axios.post('login', data) // because of the cookie
      await router.push('/')
    } catch (error) {
      console.error(error)
    }
  }
</script>

<template>
  <v-app>
    <v-main>
      <router-view />
      <main class="form-signin w-100 m-auto">
        <form @submit.prevent="submit">
          <h1 class="h3 mb-3 fw-normal">Please sign in</h1>
          <div class="form-floating">
            <input
              v-model="data.email"
              class="form-control"
              placeholder="name@example.com"
              type="email"
            >
            <label>Email address</label>
          </div>
          <div class="form-floating">
            <input
              v-model="data.password"
              class="form-control"
              placeholder="Password"
              type="password"
            >
            <label>Password</label>
          </div>
          <button class="btn btn-primary w-100 py-2" type="submit">
            Sign in
          </button>
        </form>
      </main>
    </v-main>
  </v-app>
</template>

<style scoped>
.form-signin {
  max-width: 330px;
  padding: 1rem;
}

.form-signin .form-floating:focus-within {
  z-index: 2;
}

.form-signin input[type="email"] {
  margin-bottom: -1px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.form-signin input[type="password"] {
  margin-bottom: 10px;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
</style>
