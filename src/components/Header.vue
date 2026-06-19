<template>
  <header class="sticky top-0 z-50 bg-white shadow-md">
    <div
      class="container mx-auto flex items-center justify-between px-6 py-4"
    >
      <!-- Logo -->
      <RouterLink
        to="/"
        class="text-2xl font-extrabold text-blue-600 hover:text-blue-700"
      >
        Nim Sokny
      </RouterLink>

      <!-- Navigation -->
       <Navigation/>
      

      <!-- Button -->
      <RouterLink
        to="/contact"
        class="hidden rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700 md:block"
      >
        Hire Me
      </RouterLink>

      <!-- Mobile Menu Icon -->
      <button class="md:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-7 w-7 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </div>
  </header>
</template>

<script setup>
import Navigation from './Navigation.vue';
</script>