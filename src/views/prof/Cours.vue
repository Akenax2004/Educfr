<template>
  <div class="flex min-h-screen text-black">
    
    <!-- Sidebar Prof -->
    <SidebarProf customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar Prof -->
      <NavbarProf />

      <div class="p-6">
        
        <!-- Titre -->
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">📘 Mes Cours</h1>

        <!-- Bouton Ajouter -->
        <RouterLink
          to="/prof/cours/ajout"
          class="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:bg-indigo-700 transition"
        >
          ➕ Ajouter un cours
        </RouterLink>

        <!-- Recherche -->
        <div class="mt-6 mb-6 flex items-center gap-4">
          <input
            v-model="search"
            type="text"
            placeholder="Rechercher un cours..."
            class="w-full sm:w-96 p-3 border border-gray-300 rounded-xl shadow-sm 
                   focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <!-- Tableau des cours -->
        <div class="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
          <table class="min-w-full text-left">
            <thead class="bg-indigo-600 text-white">
              <tr>
                <th class="p-4">Titre</th>
                <th class="p-4">Catégorie</th>
                <th class="p-4">Nombre d'étudiants</th>
                <th class="p-4">Statut</th>
                <th class="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="c in filteredCours"
                :key="c.id"
                class="border-b hover:bg-gray-50 transition"
              >
                <td class="p-4 font-medium">{{ c.title }}</td>
                <td class="p-4">{{ c.category }}</td>
                <td class="p-4">{{ c.students }}</td>

                <td class="p-4">
                  <span
                    :class="[
                      'px-3 py-1 rounded-full text-sm',
                      c.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    ]"
                  >
                    {{ c.active ? 'Actif' : 'Inactif' }}
                  </span>
                </td>

                <td class="p-4 flex items-center gap-3 justify-center">
                  <button class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200">
                    Voir
                  </button>
                  <button class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200">
                    Modifier
                  </button>
                  <button class="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200">
                    Supprimer
                  </button>
                </td>

              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import SidebarProf from "@/components/prof/SidebarProf.vue";
import NavbarProf from "@/components/prof/NavbarProf.vue";

const search = ref("");

// Cours fictifs du professeur
const cours = ref([
  { id: 1, title: "Développement Web", category: "Informatique", students: 42, active: true },
  { id: 2, title: "Mathématiques Avancées", category: "Sciences", students: 30, active: true },
  { id: 3, title: "Introduction au Réseau", category: "Informatique", students: 25, active: false },
  { id: 4, title: "Cyber Sécurité 1", category: "Sécurité", students: 18, active: true },
]);

// Filtrage
const filteredCours = computed(() => {
  return cours.value.filter((c) =>
    c.title.toLowerCase().includes(search.value.toLowerCase())
  );
});
</script>
