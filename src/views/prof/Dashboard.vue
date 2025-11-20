<template>
  <div class="flex min-h-screen text-black">

    <SidebarProf class="sticky top-0 self-start h-screen" />
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <NavbarProf />


      <div class="p-6">

        <!-- TITRE -->
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">
          👨‍🏫 Tableau de bord Professeur
        </h1>

        <!-- STATISTIQUES -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <!-- Carte : Cours actifs -->
          <div class="bg-white/60 backdrop-blur-lg shadow-lg rounded-2xl p-6 border border-white/30 hover:shadow-xl transition-all">
            <h2 class="text-xl font-semibold text-gray-700 mb-2">📘 Cours actifs</h2>
            <p class="text-4xl font-extrabold text-indigo-600">{{ stats.cours }}</p>
          </div>

          <!-- Carte : Étudiants inscrits -->
          <div class="bg-white/60 backdrop-blur-lg shadow-lg rounded-2xl p-6 border border-white/30 hover:shadow-xl transition-all">
            <h2 class="text-xl font-semibold text-gray-700 mb-2">👥 Étudiants suivis</h2>
            <p class="text-4xl font-extrabold text-indigo-600">{{ stats.etudiants }}</p>
          </div>

          <!-- Carte : Devoirs à corriger -->
          <div class="bg-white/60 backdrop-blur-lg shadow-lg rounded-2xl p-6 border border-white/30 hover:shadow-xl transition-all">
            <h2 class="text-xl font-semibold text-gray-700 mb-2">📝 Devoirs à corriger</h2>
            <p class="text-4xl font-extrabold text-indigo-600">{{ stats.devoirs }}</p>
          </div>
        </div>

        <!-- SECTIONS -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

          <!-- Derniers devoirs publiés -->
          <div class="bg-white/70 shadow-xl backdrop-blur-xl rounded-2xl p-6 border border-white/30">
            <h2 class="text-2xl font-bold text-gray-800 mb-4">📝 Derniers devoirs publiés</h2>

            <ul v-if="recentDevoirs.length">
              <li
                v-for="d in recentDevoirs"
                :key="d.id"
                class="p-4 mb-3 bg-white/80 rounded-xl hover:shadow-lg transition-all border border-gray-200 flex justify-between"
              >
                <div>
                  <p class="text-lg font-semibold text-gray-700">{{ d.titre }}</p>
                  <p class="text-sm text-gray-500">Publié le : {{ d.date }}</p>
                </div>
                <RouterLink
                  :to="'/prof/devoirs/' + d.id"
                  class="text-indigo-600 font-semibold hover:underline"
                >
                  Voir →
                </RouterLink>
              </li>
            </ul>

            <p v-else class="text-gray-500">Aucun devoir disponible.</p>
          </div>

          <!-- Cours actifs -->
          <div class="bg-white/70 shadow-xl backdrop-blur-xl rounded-2xl p-6 border border-white/30">
            <h2 class="text-2xl font-bold text-gray-800 mb-4">📘 Mes cours actifs</h2>

            <ul v-if="coursActifs.length">
              <li
                v-for="c in coursActifs"
                :key="c.id"
                class="p-4 mb-3 bg-white/80 rounded-xl hover:shadow-lg transition-all border border-gray-200 flex justify-between"
              >
                <div>
                  <p class="text-lg font-semibold text-gray-700">{{ c.nom }}</p>
                  <p class="text-sm text-gray-500">{{ c.etudiants }} étudiants inscrits</p>
                </div>
                <RouterLink
                  :to="'/prof/cours/' + c.id"
                  class="text-indigo-600 font-semibold hover:underline"
                >
                  Gérer →
                </RouterLink>
              </li>
            </ul>

            <p v-else class="text-gray-500">Aucun cours actif.</p>
          </div>

        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import SidebarProf from "@/components/prof/SidebarProf.vue";
import NavbarProf from "@/components/prof/NavbarProf.vue";

// Statistiques simulées
const stats = ref({
  cours: 5,
  etudiants: 134,
  devoirs: 12,
});

// Derniers devoirs
const recentDevoirs = ref([
  { id: 1, titre: "Projet HTML", date: "18 Nov 2025" },
  { id: 2, titre: "Exercice JavaScript", date: "16 Nov 2025" },
  { id: 3, titre: "TP PHP MVC", date: "15 Nov 2025" },
]);

// Cours actifs
const coursActifs = ref([
  { id: 1, nom: "Développement Web", etudiants: 45 },
  { id: 2, nom: "Analyse de données", etudiants: 32 },
  { id: 3, nom: "Sécurité Informatique", etudiants: 57 },
]);
</script>
