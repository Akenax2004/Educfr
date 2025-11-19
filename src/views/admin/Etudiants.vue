<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar -->
      <Navbar />

      <div class="p-6 w-full">
        <!-- Titre -->
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">👨‍🎓 Liste des Étudiants</h1>

        <!-- Barre d'action -->
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <!-- Recherche -->
          <input type="text" v-model="search" placeholder="Rechercher un étudiant..."
            class="border rounded-xl px-4 py-2 w-full md:w-1/3 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none" />

          <!-- Bouton Ajouter -->
          <button
            class="bg-indigo-600 text-white px-5 py-2 rounded-xl shadow hover:bg-indigo-700 transition flex items-center gap-2 self-start">
            <RouterLink to="/etudiants/ajout">➕ Ajouter un étudiant</RouterLink>
          </button>
        </div>

        <!-- Tableau -->
        <div class="bg-white p-4 rounded-2xl shadow-md overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-indigo-100 text-indigo-700">
                <th class="p-3 text-left">Nom</th>
                <th class="p-3 text-left">Email</th>
                <th class="p-3 text-left">Niveau</th>
                <th class="p-3 text-left">Statut</th>
                <th class="p-3 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="etudiant in filteredStudents" :key="etudiant.id" class="border-b hover:bg-gray-50 transition">
                <td class="p-3 font-medium">{{ etudiant.nom }}</td>
                <td class="p-3">{{ etudiant.email }}</td>
                <td class="p-3">{{ etudiant.niveau }}</td>
                <td class="p-3">
                  <span :class="[
                    'px-3 py-1 rounded-full text-sm',
                    etudiant.actif ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  ]">
                    {{ etudiant.actif ? 'Actif' : 'Inactif' }}
                  </span>
                </td>

                <td class="p-3 flex items-center gap-3">
                  <button class="text-blue-600 hover:underline" @click="openModal('view', etudiant)">Voir</button>
                  <button class="text-yellow-600 hover:underline" @click="openModal('edit', etudiant)">Modifier</button>
                  <button class="text-red-600 hover:underline" @click="openModal('delete', etudiant)">Supprimer</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ========== MODALES ========== -->

      <!-- Overlay -->
      <div v-if="modalType !== null"
        class="fixed inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center z-50"
        @click.self="closeModal">

        <!-- Contenu de la modale -->
        <div class="bg-white w-[90%] md:w-[450px] rounded-2xl p-6 shadow-xl">

          <!-- Voir -->
          <div v-if="modalType === 'view'">
            <h2 class="text-xl font-bold mb-4 text-indigo-700">👀 Détails de l’étudiant</h2>
            <p><strong>Nom :</strong> {{ selectedStudent.nom }}</p>
            <p><strong>Email :</strong> {{ selectedStudent.email }}</p>
            <p><strong>Niveau :</strong> {{ selectedStudent.niveau }}</p>
            <p><strong>Statut :</strong> {{ selectedStudent.actif ? "Actif" : "Inactif" }}</p>
          </div>

          <!-- Modifier -->
          <div v-if="modalType === 'edit'">
            <h2 class="text-xl font-bold mb-4 text-yellow-700">✏️ Modifier l’étudiant</h2>

            <label class="block mb-2">Nom</label>
            <input v-model="editForm.nom" class="w-full border rounded p-2 mb-3" />

            <label class="block mb-2">Email</label>
            <input v-model="editForm.email" class="w-full border rounded p-2 mb-3" />

            <label class="block mb-2">Niveau</label>
            <input v-model="editForm.niveau" class="w-full border rounded p-2 mb-3" />

            <label class="block mb-2">Actif ?</label>
            <select v-model="editForm.actif" class="w-full border rounded p-2">
              <option :value="true">Actif</option>
              <option :value="false">Inactif</option>
            </select>
          </div>

          <!-- Supprimer -->
          <div v-if="modalType === 'delete'">
            <h2 class="text-xl font-bold mb-4 text-red-700">⚠️ Confirmation</h2>
            <p>Voulez-vous vraiment supprimer <strong>{{ selectedStudent.nom }}</strong> ?</p>
          </div>

          <!-- Boutons -->
          <div class="mt-6 flex justify-end gap-3">
            <button class="px-4 py-2 rounded bg-gray-200" @click="closeModal">Annuler</button>

            <button v-if="modalType === 'edit'" class="px-4 py-2 rounded bg-yellow-600 text-white" @click="saveEdit">
              Enregistrer
            </button>

            <button v-if="modalType === 'delete'" class="px-4 py-2 rounded bg-red-600 text-white"
              @click="confirmDelete">
              Supprimer
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import Navbar from "@/components/admin/Navbar.vue";
import Sidebar from "@/components/admin/Sidebar.vue";
import { ref, computed } from 'vue';

const search = ref("");

const students = ref([
  { id: 1, nom: "Axel", email: "axel@example.com", niveau: "Licence 3", actif: true },
  { id: 2, nom: "Sarah Toko", email: "sarah@example.com", niveau: "Master 1", actif: true },
  { id: 3, nom: "Kelvin H.", email: "kelvin@example.com", niveau: "Licence 2", actif: false },
]);


const filteredStudents = computed(() =>
  students.value.filter(e =>
    e.nom.toLowerCase().includes(search.value.toLowerCase()) ||
    e.email.toLowerCase().includes(search.value.toLowerCase())
  )
);

// Modales
const modalType = ref(null); // "view" | "edit" | "delete" | null
const selectedStudent = ref({});
const editForm = ref({});

function openModal(type, data) {
  modalType.value = type;
  selectedStudent.value = data;
  editForm.value = { ...data };
}

function closeModal() {
  modalType.value = null;
}

function saveEdit() {
  const index = students.value.findIndex(e => e.id === selectedStudent.value.id);
  students.value[index] = { ...editForm.value };
  closeModal();
}

function confirmDelete() {
  students.value = students.value.filter(e => e.id !== selectedStudent.value.id);
  closeModal();
}
</script>

<style scoped>
table th,
table td {
  white-space: nowrap;
}
</style>
