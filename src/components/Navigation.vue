<template>
    <nav class="hidden items-center space-x-8 md:flex">
        <RouterLink
          to="/"
          class="font-medium text-gray-700 transition hover:text-blue-600"
          active-class="text-blue-600 border-b-2 border-blue-600 pb-1"
        >
          Home
        </RouterLink>

        <RouterLink
          to="/about"
          class="font-medium text-gray-700 transition hover:text-blue-600"
          active-class="text-blue-600 border-b-2 border-blue-600 pb-1"
        >
          About
        </RouterLink>

        <RouterLink
          to="/projects"
          class="font-medium text-gray-700 transition hover:text-blue-600"
          active-class="text-blue-600 border-b-2 border-blue-600 pb-1"
        >
          Projects
        </RouterLink>

        <RouterLink
          to="/skills"
          class="font-medium text-gray-700 transition hover:text-blue-600"
          active-class="text-blue-600 border-b-2 border-blue-600 pb-1"
        >
          Skills
        </RouterLink>

        <RouterLink
          to="/contact"
          class="font-medium text-gray-700 transition hover:text-blue-600"
          active-class="text-blue-600 border-b-2 border-blue-600 pb-1"
        >
          Contact
        </RouterLink>
      </nav>
</template>

<script setup>

</script>