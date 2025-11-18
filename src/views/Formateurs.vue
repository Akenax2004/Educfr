<template>
<div class="flex min-h-screen text-black">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar -->
      <Navbar />

      <div class="p-6">
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">👨‍🏫 Liste des formateurs</h1>
        <button
        class="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:bg-indigo-700 transition"
      >
        <RouterLink to="/formateurs/ajout">➕ Ajouter un formateur</RouterLink>
      </button>

        <!-- Barre de recherche -->
        <div class="mb-6 flex items-center gap-4">
          <input
            v-model="search"
            type="text"
            placeholder="Rechercher un formateur..."
            class="w-full sm:w-96 p-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <!-- Tableau -->
        <div class="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
          <table class="min-w-full text-left">
            <thead class="bg-indigo-600 text-white">
              <tr>
                <th class="p-4">Nom</th>
                <th class="p-4">Spécialité</th>
                <th class="p-4">Email</th>
                <th class="p-4">Statut</th>
                <th class="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="f in filteredFormateurs"
                :key="f.id"
                class="border-b hover:bg-gray-50 transition"
              >
                <td class="p-4 font-medium">{{ f.name }}</td>
                <td class="p-4">{{ f.speciality }}</td>
                <td class="p-4">{{ f.email }}</td>

                <td class="p-4">
                  <span :class="[
                      'px-3 py-1 rounded-full text-sm',
                      f.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    ]">
                    {{ f.active ? 'Actif' : 'Inactif' }}
                  </span>
                </td>

                <td class="p-4 flex items-center gap-3 justify-center">
                  <button class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200">Voir</button>
                  <button class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200">Modifier</button>
                  <button class="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200">Supprimer</button>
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
import Sidebar from "@/components/Sidebar.vue";
import Navbar from "@/components/Navbar.vue";

const search = ref("");

const formateurs = ref([
  { id: 1, name: "Jean Dupont", speciality: "Développement Web", email: "jean.dupont@example.com", active: true },
  { id: 2, name: "Sophie Akiba", speciality: "Mathématiques", email: "sophie.akiba@example.com", active: false },
  { id: 3, name: "Martin Agossou", speciality: "Réseaux", email: "martin.agossou@example.com", active: true },
  { id: 4, name: "Laura Tokpa", speciality: "Cybersécurité", email: "laura.tokpa@example.com", active: true }
]);

const filteredFormateurs = computed(() => {
  return formateurs.value.filter((f) =>
    f.name.toLowerCase().includes(search.value.toLowerCase())
  );
});
</script>
