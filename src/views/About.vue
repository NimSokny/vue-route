<template>
  <section class="py-16">
    <div class="max-w-6xl mx-auto">

      <!-- Title -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-800">About Me</h1>
        <p class="mt-3 text-gray-500">
          Get to know me better.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-10 items-center">

        <!-- Image -->
        <div class="flex justify-center">
          <img
            src="@/assets/img/image.jpg"
            alt="Profile"
            class="w-80 h-80 rounded-full object-cover shadow-xl border-8 border-blue-500"
          />
        </div>

        <!-- Information -->
        <div>
          <h2 class="text-3xl font-bold text-gray-800">
            Hi, I'm <span class="text-blue-600">Nim Sokny</span>
          </h2>

          <p class="mt-6 text-gray-600 leading-8">
            I am a passionate Web Developer who enjoys creating responsive,
            user-friendly, and modern web applications. I specialize in
            building full-stack applications using Vue.js for the frontend
            and Laravel for the backend.
          </p>

          <p class="mt-4 text-gray-600 leading-8">
            I enjoy learning new technologies, solving problems, and working
            on projects that improve my programming skills. My goal is to
            become a professional Full Stack Web Developer.
          </p>

          <!-- Personal Information -->
          <div class="grid grid-cols-2 gap-4 mt-8">

            <div>
              <h4 class="font-semibold">Name</h4>
              <p class="text-gray-600">Nim Sokny</p>
            </div>

            <div>
              <h4 class="font-semibold">Role</h4>
              <p class="text-gray-600">Web Developer</p>
            </div>

            <div>
              <h4 class="font-semibold">Email</h4>
              <p class="text-gray-600">your@email.com</p>
            </div>

            <div>
              <h4 class="font-semibold">Location</h4>
              <p class="text-gray-600">Phnom Penh, Cambodia</p>
            </div>

          </div>

          <!-- Skills -->
          <div class="mt-8">
            <h3 class="font-bold text-xl mb-4">My Skills</h3>

            <div class="flex flex-wrap gap-3">
              <span class="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                Vue.js
              </span>

              <span class="bg-red-100 text-red-700 px-4 py-2 rounded-full">
                Laravel
              </span>

              <span class="bg-green-100 text-green-700 px-4 py-2 rounded-full">
                Tailwind CSS
              </span>

              <span class="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full">
                JavaScript
              </span>

              <span class="bg-purple-100 text-purple-700 px-4 py-2 rounded-full">
                MySQL
              </span>

              <span class="bg-gray-200 text-gray-700 px-4 py-2 rounded-full">
                Git & GitHub
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
</script>