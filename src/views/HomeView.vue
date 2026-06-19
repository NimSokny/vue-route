<template>
  <section
    class="flex flex-col-reverse items-center justify-between gap-12 py-16 md:flex-row"
  >
    <!-- Left Content -->
    <div class="text-center md:w-1/2 md:text-left">
      <p class="mb-2 text-lg text-blue-600 font-semibold">
        Hello, I'm
      </p>

      <h1 class="text-5xl font-extrabold text-gray-900">
        Nim Sokny
      </h1>

      <h2 class="mt-4 text-2xl font-semibold text-gray-600">
        Web Developer
      </h2>

      <p class="mt-6 leading-8 text-gray-600">
        I enjoy building responsive, user-friendly web applications using
        <span class="font-semibold text-blue-600">Vue.js</span>,
        <span class="font-semibold text-red-500">Laravel</span>,
        Tailwind CSS, and REST APIs.
        I am passionate about learning new technologies and creating clean,
        efficient, and maintainable applications.
      </p>

      <!-- Skills -->
      <div class="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
        <span
          class="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700"
        >
          Vue.js
        </span>

        <span
          class="rounded-full bg-red-100 px-4 py-2 text-sm font-medium text-red-700"
        >
          Laravel
        </span>

        <span
          class="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700"
        >
          Tailwind CSS
        </span>

        <span
          class="rounded-full bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700"
        >
          MySQL
        </span>

        <span
          class="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700"
        >
          Git
        </span>
      </div>

      <!-- Buttons -->
      <div class="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
        <RouterLink
          to="/contact"
          class="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Contact Me
        </RouterLink>

        <RouterLink
          to="/projects"
          class="rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
        >
          View Projects
        </RouterLink>
      </div>
    </div>

    <!-- Right Image -->
    <div class="flex justify-center md:w-1/2">
      <div
        class="overflow-hidden rounded-full border-8 border-blue-500 shadow-2xl"
      >
        <img
          src="@/assets/img/image.jpg"
          alt="Profile"
          class="h-80 w-80 object-cover"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
// No script needed
</script>