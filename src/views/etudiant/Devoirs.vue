<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar Étudiant -->
    <SidebarEtudiant class="sticky top-0 self-start h-screen" />
    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar Étudiant -->
      <NavbarEtudiant />

    <div class="p-6">
      <h1 class="text-3xl font-bold text-gray-800 mb-6">📝 Mes Devoirs</h1>

      <!-- Tableau -->
      <div class="bg-white shadow-xl rounded-2xl p-6">
        <table class="w-full table-auto">
          <thead>
            <tr class="text-left bg-gray-100 text-gray-700">
              <th class="p-4">Titre</th>
              <th class="p-4">Cours</th>
              <th class="p-4">Date limite</th>
              <th class="p-4">Statut</th>
              <th class="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="(devoir, index) in devoirs"
              :key="index"
              class="border-b hover:bg-gray-50"
            >
              <td class="p-4 font-semibold">{{ devoir.titre }}</td>
              <td class="p-4">{{ devoir.cours }}</td>
              <td class="p-4">{{ devoir.date }}</td>

              <td class="p-4">
                <span
                  class="px-3 py-1 rounded-full text-sm font-medium"
                  :class="{
                    'bg-green-100 text-green-700': devoir.statut === 'Fait',
                    'bg-yellow-100 text-yellow-700': devoir.statut === 'En attente',
                    'bg-red-100 text-red-700': devoir.statut === 'En retard',
                  }"
                >
                  {{ devoir.statut }}
                </span>
              </td>

              <td class="p-4">
                <button
                  @click="ouvrirModal(devoir)"
                  class="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow transition"
                >
                  Voir
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODALE DE SOUMISSION -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white w-full max-w-xl rounded-2xl p-6 shadow-xl">
        <h2 class="text-xl font-bold text-gray-800 mb-4">
          📤 Soumettre le devoir : {{ devoirSelectionne?.titre }}
        </h2>

        <label class="block text-gray-700 font-medium mb-2">
          Charger votre fichier :
        </label>
        <input
          type="file"
          class="block w-full border rounded-lg p-3 mb-6 bg-gray-50"
        />

        <div class="flex justify-end gap-4">
          <button
            @click="showModal = false"
            class="px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300"
          >
            Annuler
          </button>

          <button
            class="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow"
          >
            Soumettre
          </button>
        </div>
      </div>
    </div>
    </div>
    
  </div>
</template>

<script setup>
import { ref } from "vue";
import NavbarEtudiant from "@/components/etudiant/NavbarEtudiant.vue";
import SidebarEtudiant from "@/components/etudiant/SidebarEtudiant.vue";

const showModal = ref(false);
const devoirSelectionne = ref(null);

const devoirs = ref([
  { titre: "Exercice JavaScript", cours: "JavaScript", date: "20 Nov 2025", statut: "En attente" },
  { titre: "Projet Vue.js", cours: "Vue.js", date: "18 Nov 2025", statut: "Fait" },
  { titre: "Quiz HTML/CSS", cours: "Frontend", date: "15 Nov 2025", statut: "En retard" },
]);

const ouvrirModal = (devoir) => {
  devoirSelectionne.value = devoir;
  showModal.value = true;
};
</script>
