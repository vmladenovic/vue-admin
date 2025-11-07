<script setup lang="ts">
import {onMounted} from 'vue'
import axios from "axios";

const orders = ref([]);

  onMounted(async () => {
    const {data} = await axios.get('orders')
    orders.value = data
  })

</script>

<template>
  <v-expansion-panels v-for="order in orders" :key="order.id">
    <v-expansion-panel>
      <v-expansion-panel-title>
        {{order.name}} {{order.total}}
      </v-expansion-panel-title>
      <v-expansion-panel-text>
        <v-table>
          <thead>
          <tr>
            <th class="text-left">
              #
            </th>
            <th class="text-left">
              Product title
            </th>
            <th class="text-left">
              Price
            </th>
            <th class="text-left">
              Quantity
            </th>
          </tr>
          </thead>
          <tbody>
          <tr
            v-for="item in order.order_items"
            :key="item.id"
          >
            <td>{{ item.id }}</td>
            <td>{{ item.product_title }}</td>
            <td>{{ item.price}}</td>
            <td>{{ item.quantity }}</td>
          </tr>
          </tbody>
        </v-table>
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>

<route lang="yaml">
  meta:
    layout: layout
</route>
