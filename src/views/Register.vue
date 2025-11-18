<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="w-full max-w-sm bg-white p-8 rounded-xl shadow-lg">
      <h1 class="text-2xl font-extrabold font-weight: 700 text-center text-gray-900 mb-6">Créez votre compte</h1>

      <form @submit.prevent="register" class="text-gray-700">
        <div class="mb-4 ">
          <label class="block text-gray-700 mb-1">Nom</label>
          <input
            type="text"
            v-model="name"
            placeholder="Jonh Doe"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-1">Adresse email</label>
          <input
            type="email"
            v-model="email"
            placeholder="ex: nom@gmail.com"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div class="mb-6">
          <label class="block text-gray-700 mb-1">Mot de passe</label>
          <input
            type="password"
            v-model="password"
            placeholder="••••••••"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          class="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition cursor-pointer">
          Créer un compte
        </button>
      </form>

      <p class="text-center text-sm text-gray-600 mt-6">
        Déjà inscrit ?
        <router-link to="/" class="text-indigo-600 hover:underline">
          Se connecter
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const name = ref("")
const email = ref("")
const password = ref("")

const register = () => {
  console.log("Inscription:", name.value, email.value, password.value)
}
</script>
