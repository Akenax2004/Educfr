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
                  <button
                    class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200"
                    @click="openModal('view', f)"
                  >
                    Voir
                  </button>
                  <button
                    class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200"
                    @click="openModal('edit', f)"
                  >
                    Modifier
                  </button>
                  <button
                    class="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                    @click="openModal('delete', f)"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ========== MODALES ========== -->

      <!-- Overlay blanc flou -->
      <div
        v-if="modalType !== null"
        class="fixed inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center z-50"
        @click.self="closeModal"
      >

        <!-- Contenu de la modale -->
        <div class="bg-white w-[90%] md:w-[450px] rounded-2xl p-6 shadow-xl">

          <!-- Voir -->
          <div v-if="modalType === 'view'">
            <h2 class="text-xl font-bold mb-4 text-indigo-700">👀 Détails du formateur</h2>
            <p><strong>Nom :</strong> {{ selected.name }}</p>
            <p><strong>Spécialité :</strong> {{ selected.speciality }}</p>
            <p><strong>Email :</strong> {{ selected.email }}</p>
            <p><strong>Statut :</strong> {{ selected.active ? "Actif" : "Inactif" }}</p>
          </div>

          <!-- Modifier -->
          <div v-if="modalType === 'edit'">
            <h2 class="text-xl font-bold mb-4 text-yellow-700">✏️ Modifier un formateur</h2>

            <label class="block mb-2">Nom</label>
            <input v-model="editForm.name" class="w-full border rounded p-2 mb-3"/>

            <label class="block mb-2">Spécialité</label>
            <input v-model="editForm.speciality" class="w-full border rounded p-2 mb-3"/>

            <label class="block mb-2">Email</label>
            <input v-model="editForm.email" class="w-full border rounded p-2 mb-3"/>

            <label class="block mb-2">Statut</label>
            <select v-model="editForm.active" class="w-full border rounded p-2">
              <option :value="true">Actif</option>
              <option :value="false">Inactif</option>
            </select>
          </div>

          <!-- Supprimer -->
          <div v-if="modalType === 'delete'">
            <h2 class="text-xl font-bold mb-4 text-red-700">⚠️ Confirmation</h2>
            <p>Voulez-vous vraiment supprimer <strong>{{ selected.name }}</strong> ?</p>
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

const formateurs = ref([
  { id: 1, name: "Jean Dupont", speciality: "Développement Web", email: "jean.dupont@example.com", active: true },
  { id: 2, name: "Sophie Akiba", speciality: "Mathématiques", email: "sophie.akiba@example.com", active: false },
  { id: 3, name: "Martin Agossou", speciality: "Réseaux", email: "martin.agossou@example.com", active: true },
  { id: 4, name: "Laura Tokpa", speciality: "Cybersécurité", email: "laura.tokpa@example.com", active: true }
]);

const filteredFormateurs = computed(() =>
  formateurs.value.filter((f) =>
    f.name.toLowerCase().includes(search.value.toLowerCase())
  )
);

// Gestion des modales
const modalType = ref(null); // "view" | "edit" | "delete"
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
  const idx = formateurs.value.findIndex((f) => f.id === selected.value.id);
  formateurs.value[idx] = { ...editForm.value };
  closeModal();
}

function confirmDelete() {
  formateurs.value = formateurs.value.filter((f) => f.id !== selected.value.id);
  closeModal();
}
</script>
