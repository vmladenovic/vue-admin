<script setup lang="ts">
import axios from "axios";
import router from "@/router";
import {onMounted} from "vue";

const paramId = ref<number>(useRoute().params.id);
const data = reactive({
  title: '',
  description: '',
  image: '',
  price: '',
})

onMounted(async () => {
  if (!!paramId.value) {
    const {data: product} = await axios.get(`/product/${paramId.value}`);

    data.title = product.title;
    data.description = product.description;
    data.image = product.image;
    data.price = product.price;

  }
})

async function onSubmit() {
  if (paramId.value) {
    // update
    await axios.put(`/product/${paramId.value}`, data);
  } else {
    // create
    await axios.post('products', data);
  }

  await router.push('/products');
}
</script>

<template>
  <v-app>
    <Nav :user="user" />
    <div class="container-fluid">
      <div class="row">
        <Menu />
        <main class="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <div class="table-responsive small">
            <form @submit.prevent="onSubmit">
              <div class="mb-3">
                <v-text-field label="Title" v-model="data.title"/>
              </div>
              <div class="mb-3">
                <v-textarea label="Description" v-model="data.description" />
              </div>
              <div class="mb-3">
                <v-text-field label="Image" v-model="data.image" />
              </div>
              <div class="mb-3">
                <v-text-field label="Price" type="number" min="0" v-model="data.price"/>
              </div>
              <v-btn type="submit" baseColor="primary">Save</v-btn>
            </form>
            <router-view />
          </div>
        </main>
      </div>
    </div>
  </v-app>
  <router-view />
</template>
