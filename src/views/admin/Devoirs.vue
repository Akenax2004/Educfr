<template>
  <div class="flex min-h-screen text-black ">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar -->
      <Navbar />

      <div class="p-6">
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">📝 Liste des devoirs</h1>

        <button
          class="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:bg-indigo-700 transition"
        >
          <RouterLink to="/devoirs/ajout">➕ Ajouter un devoir</RouterLink>
        </button>

        <!-- Barre de recherche -->
        <div class="mb-6 flex items-center gap-4">
          <input
            v-model="search"
            type="text"
            placeholder="Rechercher un devoir..."
            class="w-full sm:w-96 p-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <!-- Tableau -->
        <div class="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
          <table class="min-w-full text-left">
            <thead class="bg-indigo-600 text-white">
              <tr>
                <th class="p-4">Titre</th>
                <th class="p-4">Cours</th>
                <th class="p-4">Date limite</th>
                <th class="p-4">Statut</th>
                <th class="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="d in filteredDevoirs"
                :key="d.id"
                class="border-b hover:bg-gray-50 transition"
              >
                <td class="p-4 font-medium">{{ d.title }}</td>
                <td class="p-4">{{ d.course }}</td>
                <td class="p-4">{{ d.deadline }}</td>

                <td class="p-4">
                  <span :class="[
                    'px-3 py-1 rounded-full text-sm',
                    d.completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  ]">
                    {{ d.completed ? 'Terminé' : 'En attente' }}
                  </span>
                </td>

                <td class="p-4 flex items-center gap-3 justify-center">
                  <button
                    class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200"
                    @click="openModal('view', d)"
                  >
                    Voir
                  </button>

                  <button
                    class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200"
                    @click="openModal('edit', d)"
                  >
                    Modifier
                  </button>

                  <button
                    class="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                    @click="openModal('delete', d)"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ================= MODALES ================= -->

      <!-- Overlay blanc + flou -->
      <div
        v-if="modalType !== null"
        class="fixed inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center z-50"
        @click.self="closeModal"
      >
        <div class="bg-white w-[90%] md:w-[450px] rounded-2xl p-6 shadow-xl">

          <!-- Voir -->
          <div v-if="modalType === 'view'">
            <h2 class="text-xl font-bold mb-4 text-indigo-700">👀 Détails du devoir</h2>
            <p><strong>Titre :</strong> {{ selected.title }}</p>
            <p><strong>Cours :</strong> {{ selected.course }}</p>
            <p><strong>Date limite :</strong> {{ selected.deadline }}</p>
            <p><strong>Statut :</strong> {{ selected.completed ? "Terminé" : "En attente" }}</p>
          </div>

          <!-- Modifier -->
          <div v-if="modalType === 'edit'">
            <h2 class="text-xl font-bold mb-4 text-yellow-700">✏️ Modifier le devoir</h2>

            <label class="block mb-2">Titre</label>
            <input v-model="editForm.title" class="w-full border rounded p-2 mb-3"/>

            <label class="block mb-2">Cours</label>
            <input v-model="editForm.course" class="w-full border rounded p-2 mb-3"/>

            <label class="block mb-2">Date limite</label>
            <input type="date" v-model="editForm.deadline" class="w-full border rounded p-2 mb-3"/>

            <label class="block mb-2">Statut</label>
            <select v-model="editForm.completed" class="w-full border rounded p-2">
              <option :value="true">Terminé</option>
              <option :value="false">En attente</option>
            </select>
          </div>

          <!-- Supprimer -->
          <div v-if="modalType === 'delete'">
            <h2 class="text-xl font-bold mb-4 text-red-700">⚠️ Confirmation</h2>
            <p>Voulez-vous vraiment supprimer <strong>{{ selected.title }}</strong> ?</p>
          </div>

          <!-- Boutons -->
          <div class="mt-6 flex justify-end gap-3">
            <button class="px-4 py-2 rounded bg-gray-200" @click="closeModal">Annuler</button>

            <button
              v-if="modalType === 'edit'"
              class="px-4 py-2 rounded bg-yellow-600 text-white"
              @click="saveEdit"
            >
              Enregistrer
            </button>

            <button
              v-if="modalType === 'delete'"
              class="px-4 py-2 rounded bg-red-600 text-white"
              @click="confirmDelete"
            >
              Supprimer
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import Sidebar from "@/components/admin/Sidebar.vue";
import Navbar from "@/components/admin/Navbar.vue";

const search = ref("");

// Données
const devoirs = ref([
  { id: 1, title: "Devoir JavaScript", course: "Développement Web", deadline: "2025-02-20", completed: false },
  { id: 2, title: "Exercice d'Algèbre", course: "Mathématiques", deadline: "2025-02-18", completed: true },
  { id: 3, title: "Rapport sur les réseaux", course: "Réseau", deadline: "2025-02-25", completed: false },
  { id: 4, title: "Analyse de cybersécurité", course: "Cybersécurité", deadline: "2025-02-22", completed: true }
]);

// Recherche
const filteredDevoirs = computed(() =>
  devoirs.value.filter((d) =>
    d.title.toLowerCase().includes(search.value.toLowerCase()) ||
    d.course.toLowerCase().includes(search.value.toLowerCase())
  )
);

// Modales
const modalType = ref(null);
const selected = ref({});
const editForm = ref({});

function openModal(type, data) {
  modalType.value = type;
  selected.value = data;
  editForm.value = { ...data };
}

function closeModal() {
  modalType.value = null;
}

function saveEdit() {
  const index = devoirs.value.findIndex((d) => d.id === selected.value.id);
  devoirs.value[index] = { ...editForm.value };
  closeModal();
}

function confirmDelete() {
  devoirs.value = devoirs.value.filter((d) => d.id !== selected.value.id);
  closeModal();
}
</script>
