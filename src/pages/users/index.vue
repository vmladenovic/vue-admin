<script setup lang="ts">
  import axios from 'axios'
  const users = ref<Record<string, string>[]>([])
  const page = ref(1)
  const perPage = ref(10)
  const lastPage = ref(0)

  onMounted(async () => {
    try {
      const response = await axios.get('ambassadors')
      users.value = response.data
      lastPage.value = Math.ceil(users.value.length / perPage.value)
    } catch (error) {
      console.error(error)
    }
  })

</script>

<template>
  <v-table>
    <thead>
      <tr>
        <th class="text-left">
          #
        </th>
        <th class="text-left">
          Name
        </th>
        <th class="text-left">
          Email
        </th>
        <th class="text-left">
          Actions
        </th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="user in users.slice((page - 1) * perPage, page * perPage)"
        :key="user.id"
      >
        <td>{{ user.id }}</td>
        <td>{{ user.first_name }} {{ user.last_name }}</td>
        <td>{{ user.email }}</td>
        <td>
          <v-btn color="primary" elevation="" :href="`/users/${user.id}/links`" variant="elevated">
            View
          </v-btn></td>
      </tr>
    </tbody>
  </v-table>

  <v-pagination v-model="page" :length="lastPage" :total-visible="7" />
</template>

<style scoped>

</style>

<route lang="yaml">
    meta:
        layout: layout
</route>
