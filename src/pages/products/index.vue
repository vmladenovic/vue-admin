<script setup lang="ts">
import axios from 'axios'
const products = ref<Record<string, string>[]>([])
const page = ref(1)
const perPage = ref(10)
const lastPage = ref(0)

onMounted(async () => {
  try {
    const response = await axios.get('products')
    products.value = response.data
    lastPage.value = Math.ceil(products.value.length / perPage.value)
  } catch (error) {
    console.error(error)
  }
})

async function onDelete(id: number) {
  if (confirm('Are you sure you want to delete this product?')) {
    await axios.delete(`product/${id}`)

    products.value = products.value.filter((p) => parseInt(p.id) !== id)
  }
}
</script>

<template>
  <div>
    <div class="pt-3 pb-2 mb-3 border-bottom">
      <v-btn href="/products/create" variant="tonal" color="primary">Add</v-btn>
    </div>
    <v-table>
      <thead>
      <tr>
        <th class="text-left">
          #
        </th>
        <th class="text-left">
          Image
        </th>
        <th class="text-left">
          Title
        </th>
        <th class="text-left">
          Description
        </th>
        <th class="text-left">
          Price
        </th>
        <th class="text-left">
          Actions
        </th>
      </tr>
      </thead>
      <tbody>
      <tr
        v-for="product in products.slice((page - 1) * perPage, page * perPage)"
        :key="product.id"
      >
        <td>{{ product.id }}</td>
        <td><v-img :src="product.image" max-height="80" max-width="120" /></td>
        <td>{{ product.title }}</td>
        <td>{{ product.description }}</td>
        <td>{{ product.price }}</td>
        <td>
          <v-btn-toggle>
            <v-btn color="primary" :href="`/products/${product.id}/edit`">Edit</v-btn>
            <v-btn @click="onDelete(product.id)" color="error" >Delete</v-btn>
          </v-btn-toggle>
        </td>
      </tr>
      </tbody>
    </v-table>

    <v-pagination v-model="page" :length="lastPage" :total-visible="7" />
  </div>
</template>

<route lang="yaml">
  meta:
    layout: layout
</route>
