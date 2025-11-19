<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar Étudiant -->
    <StudentSidebar />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      <NavbarEtudiant />

      <div class="p-6">
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">
          👋 Bonjour, {{ student.name }}
        </h1>

        <!-- Cartes statistiques -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <div class="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
            <h2 class="text-lg font-semibold text-gray-600 mb-2">Mes cours</h2>
            <p class="text-3xl font-bold text-indigo-600">{{ stats.cours }}</p>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
            <h2 class="text-lg font-semibold text-gray-600 mb-2">Devoirs à rendre</h2>
            <p class="text-3xl font-bold text-indigo-600">{{ stats.devoirs }}</p>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
            <h2 class="text-lg font-semibold text-gray-600 mb-2">Moyenne</h2>
            <p class="text-3xl font-bold text-indigo-600">{{ stats.average }}%</p>
          </div>

        </div>

        <!-- Section récente -->
        <div class="bg-white p-6 rounded-2xl shadow">
          <h2 class="text-xl font-bold mb-4">📚 Derniers cours suivis</h2>

          <ul>
            <li 
              v-for="c in lastCourses" 
              :key="c.id" 
              class="p-4 border-b last:border-none hover:bg-gray-50 transition"
            >
              <span class="font-medium">{{ c.title }}</span>
              <p class="text-sm text-gray-500">{{ c.date }}</p>
            </li>
          </ul>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import NavbarEtudiant from "@/components/etudiant/NavbarEtudiant.vue";
import StudentSidebar from "@/components/etudiant/SidebarEtudiant.vue";

import { ref } from "vue";

const student = ref({
  name: "Axel",
});

const stats = ref({
  cours: 6,
  devoirs: 2,
  average: 14.5,
});

const lastCourses = ref([
  { id: 1, title: "Introduction à Vue.js", date: "Aujourd'hui" },
  { id: 2, title: "Base de données SQL", date: "Hier" },
  { id: 3, title: "Algorithme avancé", date: "Lundi" },
]);
</script>
