<script setup lang="ts">

</script>

<template>
  <div
    class="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary"
  >
    <div
      id="sidebarMenu"
      aria-labelledby="sidebarMenuLabel"
      class="offcanvas-md offcanvas-end bg-body-tertiary"
      tabindex="-1"
    >
      <div class="offcanvas-header">
        <h5 id="sidebarMenuLabel" class="offcanvas-title">
          Company name
        </h5>
        <button
          aria-label="Close"
          class="btn-close"
          data-bs-dismiss="offcanvas"
          data-bs-target="#sidebarMenu"
          type="button"
        />
      </div>
      <div
        class="offcanvas-body d-md-flex flex-column p-0 pt-lg-3 overflow-y-auto"
      >
        <ul class="nav flex-column">
          <li class="nav-item">
            <router-link
              active-class="active"
              class="nav-link"
              to="/users"
            >
              Users
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              active-class="active"
              class="nav-link"
              to="/products"
            >
              Products
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              active-class="active"
              class="nav-link"
              to="/orders"
            >
              Orders
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
