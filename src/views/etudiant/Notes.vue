<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar Étudiant -->
    <SidebarEtudiant class="sticky top-0 self-start h-screen" />
    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar Étudiant -->
      <NavbarEtudiant />
    <div class="p-6">
      <h1 class="text-3xl font-bold text-gray-800 mb-6">📊 Mes Notes</h1>

      <!-- Tableau des notes -->
      <div class="bg-white shadow-xl rounded-2xl p-6">
        <table class="w-full table-auto">
          <thead>
            <tr class="text-left bg-gray-100 text-gray-700">
              <th class="p-4">Cours</th>
              <th class="p-4">Intitulé</th>
              <th class="p-4">Note</th>
              <th class="p-4">Statut</th>
              <th class="p-4">Remarque</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="(note, index) in notes"
              :key="index"
              class="border-b hover:bg-gray-50"
            >
              <td class="p-4 font-semibold">{{ note.cours }}</td>
              <td class="p-4">{{ note.titre }}</td>
              <td class="p-4 text-lg font-bold">{{ note.note }}/20</td>

              <td class="p-4">
                <span
                  class="px-3 py-1 rounded-full text-sm font-medium"
                  :class="{
                    'bg-green-100 text-green-700': note.note >= 15,
                    'bg-yellow-100 text-yellow-700': note.note >= 10 && note.note < 15,
                    'bg-red-100 text-red-700': note.note < 10,
                  }"
                >
                  {{
                    note.note >= 15
                      ? 'Très Bien'
                      : note.note >= 10
                      ? 'Passable'
                      : 'Insuffisant'
                  }}
                </span>
              </td>

              <td class="p-4 italic text-gray-500">
                {{ note.remarque || "—" }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Statistiques globales -->
      <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <!-- Moyenne générale -->
        <div class="bg-white p-6 rounded-2xl shadow-md">
          <h2 class="text-gray-600 font-medium mb-2">Moyenne Générale</h2>
          <p class="text-3xl font-bold text-indigo-600">
            {{ moyenneGenerale }}/20
          </p>
        </div>

        <!-- Meilleure note -->
        <div class="bg-white p-6 rounded-2xl shadow-md">
          <h2 class="text-gray-600 font-medium mb-2">Meilleure Note</h2>
          <p class="text-3xl font-bold text-green-600">
            {{ meilleureNote }}/20
          </p>
        </div>

        <!-- Moins bonne note -->
        <div class="bg-white p-6 rounded-2xl shadow-md">
          <h2 class="text-gray-600 font-medium mb-2">Plus Basse Note</h2>
          <p class="text-3xl font-bold text-red-500">
            {{ pireNote }}/20
          </p>
        </div>

      </div>
    </div>
  </div>
  </div>

</template>

<script setup>
import NavbarEtudiant from "@/components/etudiant/NavbarEtudiant.vue";
import SidebarEtudiant from "@/components/etudiant/SidebarEtudiant.vue";
import { computed, ref } from "vue";


const notes = ref([
  { cours: "JavaScript", titre: "Examen final", note: 17, remarque: "Excellent travail !" },
  { cours: "Vue.js", titre: "Projet Vue", note: 14, remarque: "Bon ensemble." },
  { cours: "HTML/CSS", titre: "Quiz 3", note: 9, remarque: "Doit être revu." },
  { cours: "Base de données", titre: "Mini-projet", note: 12, remarque: "" },
]);

// Calcul des statistiques
const moyenneGenerale = computed(() => {
  const sum = notes.value.reduce((acc, n) => acc + n.note, 0);
  return (sum / notes.value.length).toFixed(2);
});

const meilleureNote = computed(() =>
  Math.max(...notes.value.map((n) => n.note))
);

const pireNote = computed(() =>
  Math.min(...notes.value.map((n) => n.note))
);
</script>
