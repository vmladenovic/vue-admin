<script setup lang="ts">
import axios from 'axios'
import {useAppStore} from "@/stores/app.ts";

const appStore = useAppStore();
const {user} = storeToRefs(appStore);
const {setUser} = useAppStore();

  const data = reactive({
    password: '',
    password_confirm: '',
  })

  async function infoSubmit() {
    const {data} = await axios.put('users/info', {
      first_name: user.value.first_name,
      last_name: user.value.last_name,
      email: user.value.email,
    })
    setUser(data)
  }

  async function passwordSubmit() {
    await axios.put('users/password', {
      password: data.password,
      password_confirm: data.password_confirm
    })
  }
</script>

<template>
  <div>
    <h3>Account information</h3>
    <form @submit.prevent="infoSubmit">
      <div class="mb-3">
        <v-text-field label="First name" v-model="user.first_name"/>
      </div>
      <div class="mb-3">
        <v-textarea label="Last name" v-model="user.last_name" />
      </div>
      <div class="mb-3">
        <v-text-field label="Email" v-model="user.email" />
      </div>

      <v-btn type="submit" baseColor="primary">Save</v-btn>
    </form>

    <h3 class="mt-4">Change password</h3>
    <form @submit.prevent="passwordSubmit">
      <div class="mb-3">
        <v-text-field label="Password" v-model="data.password"/>
      </div>
      <div class="mb-3">
        <v-textarea label="Password confirm" v-model="data.password_confirm" />
      </div>

      <v-btn type="submit" baseColor="primary">Save</v-btn>
    </form>
  </div>
</template>

<route lang="yaml">
  meta:
    layout: layout
</route>
