<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="w-full max-w-sm bg-white p-8 rounded-xl shadow-lg">
      <h1 class="text-2xl font-semibold text-center text-gray-800 mb-6">Connexion</h1>

      <form @submit.prevent="login" class="text-gray-700 " >
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Adresse Email
          </label>
          <input
            type="email"
            v-model="email"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="ex: nom@gmail.com"
          >
        </div>

        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Mot de passe
          </label>
          <input
            type="password"
            v-model="password"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="••••••••"
          >
        </div>

        <button
          type="submit"
          class="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition cursor-pointer">
          Se connecter
        </button>
      </form>

      <p class="text-center text-sm text-gray-600 mt-6">
        Pas de compte ?
        <RouterLink class="text-indigo-600 hover:underline" to="/register">Créer un compte</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const email = ref("")
const password = ref("")

const login = () => {
  console.log("Email :", email.value)
  console.log("Password :", password.value)
}
</script>
