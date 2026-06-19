<template>
  <section class="py-16">
    <!-- Heading -->
    <div class="text-center mb-12">
      <h1 class="text-4xl font-bold text-gray-800">My Projects</h1>
      <p class="mt-3 text-gray-500">
        Here are some of the projects I've worked on.
      </p>
    </div>

    <!-- Project Cards -->
    <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      <!-- Project 1 -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
        <img
          src="@/assets/img/motorbik.png"
          class="h-52 w-full object-cover"
          alt="Project"
        />

        <div class="p-6">
          <h2 class="text-xl font-bold">Rental Service</h2>

          <p class="mt-3 text-gray-600">
            A website allow people to ren (Bik, Motorbik and Car) built with Laravel, Vue.js,
            Tailwind CSS, and MySQL.
          </p>

          <div class="flex flex-wrap gap-2 mt-4">
            <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              Vue.js
            </span>

            <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
              Laravel
            </span>

            <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
              Tailwind
            </span>
          </div>

          <button
            class="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            View Project
          </button>
        </div>
      </div>

      <!-- Project 2 -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
        <img
          src="@/assets/img/image.png"
          class="h-52 w-full object-cover"
          alt="Project"
        />

        <div class="p-6">
          <h2 class="text-xl font-bold">Portfolio Website</h2>

          <p class="mt-3 text-gray-600">
            Personal portfolio created using Vue.js and Tailwind CSS.
          </p>

          <div class="flex flex-wrap gap-2 mt-4">
            <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              Vue.js
            </span>

            <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
              Tailwind
            </span>
          </div>

          <button
            class="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            View Project
          </button>
        </div>
      </div>

      <!-- Project 3 -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
        <img
          src="@/assets/img/one.png"
          class="h-52 w-full object-cover"
          alt="Project"
        />

        <div class="p-6">
          <h2 class="text-xl font-bold">Student Management</h2>

          <p class="mt-3 text-gray-600">
            CRUD application for managing student information.
          </p>

          <div class="flex flex-wrap gap-2 mt-4">
            <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
              Laravel
            </span>

            <span class="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
              MySQL
            </span>
          </div>

          <button
            class="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            View Project
          </button>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
</script>