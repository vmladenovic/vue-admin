<script setup lang="ts">
  import axios from 'axios'
  const links = ref([])

  onMounted(async () => {
    try {
      const response = await axios.get(`users/${useRoute().params.id}/links`)
      links.value = response.data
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
          Code
        </th>
        <th class="text-left">
          Count
        </th>
        <th class="text-left">
          Revenue
        </th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="link in links"
        :key="link.id"
      >
        <td>{{ link.id }}</td>
        <td>{{ link.code }}</td>
        <td>{{ link.orders.length }}</td>
        <td>{{ link.orders.reduce((res, order) => res += order.orderTotal, 0) }}</td>
      </tr>
    </tbody>
  </v-table>
</template>

<style scoped>

</style>

<route lang="yaml">
    meta:
        layout: layout
</route>
