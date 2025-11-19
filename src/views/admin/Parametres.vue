<template>
  <div class="flex min-h-screen text-black">
    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu principal -->
    <div class="flex-1 bg-gray-50 flex flex-col">
      <!-- Navbar -->
      <Navbar />

      <!-- Contenu -->
      <div class="p-6">

        <h1 class="text-3xl font-bold text-indigo-700 mb-6">⚙️ Paramètres</h1>

        <!-- Carte générale -->
        <div class="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 class="text-xl font-semibold mb-4 text-gray-800">Informations du compte</h2>

          <div class="space-y-4">

            <div>
              <label class="block text-gray-600 font-medium mb-1">Nom d'utilisateur</label>
              <input
                type="text"
                class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500"
                placeholder="Entrez votre nom"
              />
            </div>

            <div>
              <label class="block text-gray-600 font-medium mb-1">Email</label>
              <input
                type="email"
                class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500"
                placeholder="Entrez votre email"
              />
            </div>

            <button
              class="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
              💾 Enregistrer
            </button>
          </div>
        </div>

        <!-- Paramètres de sécurité -->
        <div class="bg-white rounded-xl shadow-md p-6">
          <h2 class="text-xl font-semibold mb-4 text-gray-800">Sécurité</h2>

          <div class="space-y-4">

            <div>
              <label class="block text-gray-600 font-medium mb-1">Mot de passe actuel</label>
              <input
                type="password"
                class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label class="block text-gray-600 font-medium mb-1">Nouveau mot de passe</label>
              <input
                type="password"
                class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500"
                placeholder="Nouveau mot de passe"
              />
            </div>

            <button
              class="mt-4 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition">
              🔐 Mettre à jour le mot de passe
            </button>

          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from "@/components/admin/Sidebar.vue"
import Navbar from "@/components/admin/Navbar.vue"
</script>
