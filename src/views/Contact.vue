<template>
  <section class="py-16">

    <!-- Title -->
    <div class="text-center mb-12">
      <h1 class="text-4xl font-bold text-gray-800">
        Contact Me
      </h1>

      <p class="mt-3 text-gray-500">
        Feel free to contact me anytime.
      </p>
    </div>

    <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

      <!-- Contact Information -->
      <div class="bg-white shadow-lg rounded-xl p-8">

        <h2 class="text-2xl font-bold mb-6">
          Contact Information
        </h2>

        <div class="space-y-5">

          <div>
            <h3 class="font-semibold">📧 Email</h3>
            <p class="text-gray-600">your@email.com</p>
          </div>

          <div>
            <h3 class="font-semibold">📱 Phone</h3>
            <p class="text-gray-600">+855 xx xxx xxx</p>
          </div>

          <div>
            <h3 class="font-semibold">📍 Address</h3>
            <p class="text-gray-600">
              Phnom Penh, Cambodia
            </p>
          </div>

          <div>
            <h3 class="font-semibold">💻 Skills</h3>

            <div class="flex flex-wrap gap-2 mt-2">
              <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                Vue.js
              </span>

              <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full">
                Laravel
              </span>

              <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                Tailwind CSS
              </span>

              <span class="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                MySQL
              </span>
            </div>

          </div>

        </div>

      </div>

      <!-- Contact Form -->
      <div class="bg-white shadow-lg rounded-xl p-8">

        <h2 class="text-2xl font-bold mb-6">
          Send a Message
        </h2>

        <form class="space-y-5">

          <div>
            <label class="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label class="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label class="block mb-2 font-medium">
              Subject
            </label>

            <input
              type="text"
              placeholder="Subject"
              class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label class="block mb-2 font-medium">
              Message
            </label>

            <textarea
              rows="5"
              placeholder="Write your message..."
              class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            ></textarea>
          </div>

          <button
            class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>

        </form>

      </div>

    </div>

  </section>
</template>

<script setup>
</script>