<script setup lang="ts">
  import axios from 'axios'
  import router from '@/router'

  const data = reactive({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirm: '',
  })

  async function submit () {
    await axios.post('register', data)
    await router.push('/login')
  }
</script>

<template>
  <v-app>
    <v-main>
      <router-view />
      <main class="form-signin w-100 m-auto">
        <form @submit.prevent="submit">
          <h1 class="h3 mb-3 fw-normal">Please register</h1>
          <div class="form-floating">
            <input
              v-model="data.first_name"
              class="form-control"
              placeholder="First name"
            >
            <label>First name</label>
          </div>
          <div class="form-floating">
            <input
              v-model="data.last_name"
              class="form-control"
              placeholder="Last name"
            >
            <label>Last name</label>
          </div>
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
          <div class="form-floating">
            <input
              v-model="data.password_confirm"
              class="form-control"
              placeholder="Password confirm"
              type="password"
            >
            <label>Password confirm</label>
          </div>
          <button class="btn btn-primary w-100 py-2" type="submit">
            Submit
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
