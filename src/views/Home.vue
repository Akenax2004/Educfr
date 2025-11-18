<template>
  <div class="min-h-screen bg-gray-100 text-gray-800 flex flex-col">
    <!-- Navbar -->
    <header class="bg-white shadow p-4 flex justify-between items-center">
      <h1 class="text-xl font-bold text-indigo-600">Logo</h1>
      <nav class="space-x-4">
        <button class="px-3 py-2 rounded-lg bg-indigo-600 text-white"><RouterLink to="/dashboard">Dashboard</RouterLink></button>
        <button class="px-3 py-2 rounded-lg bg-indigo-600 text-white"><RouterLink to="/cours">Cours</RouterLink></button>
        <!-- <button class="px-3 py-2 rounded-lg bg-indigo-600 text-white">Profil</button> -->
      </nav>
    </header>

    <!-- Contenu principal -->
    <main class="p-6 flex-1">
      <h2 class="text-2xl font-semibold mb-4">Bienvenue sur la plateforme éducative</h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Carte cours -->
        <div class="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
          <h3 class="text-lg font-bold mb-2 text-indigo-600">Mathématiques</h3>
          <p class="text-sm mb-3">Cours interactifs et exercices corrigés.</p>
          <button class="px-3 py-2 bg-indigo-600 text-white rounded-lg w-full">Accéder</button>
        </div>

        <div class="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
          <h3 class="text-lg font-bold mb-2 text-indigo-600">Programmation</h3>
          <p class="text-sm mb-3">Apprends le JS, Python et plus.</p>
          <button class="px-3 py-2 bg-indigo-600 text-white rounded-lg w-full">Accéder</button>
        </div>

        <div class="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
          <h3 class="text-lg font-bold mb-2 text-indigo-600">Sciences</h3>
          <p class="text-sm mb-3">Expériences et démonstrations.</p>
          <button class="px-3 py-2 bg-indigo-600 text-white rounded-lg w-full">Accéder</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
// Future logic here
</script>

<style>
/* Custom styles if needed */
</style>
