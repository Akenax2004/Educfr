<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar -->
      <Navbar />

      <div class="p-6 text-gray-800">

        <!-- Titre -->
        <div class="mb-6 flex items-center justify-between">
          <h1 class="text-3xl font-bold text-indigo-700 flex items-center gap-2">
            📚 Liste des Cours
          </h1>

          <button class="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:bg-indigo-700 transition">
            <RouterLink to="/cours/ajout">➕ Ajouter un cours</RouterLink>
          </button>
        </div>

        <!-- Barre de recherche -->
        <div class="mb-6">
          <input v-model="search" type="text" placeholder="Rechercher un cours..." class="w-full p-3 rounded-xl border border-gray-300 shadow-sm focus:ring focus:ring-indigo-300" />
        </div>

        <!-- Tableau des cours -->
        <div class="bg-white rounded-xl shadow-md overflow-hidden">
          <table class="w-full text-left">
            <thead class="bg-gray-100 text-gray-700">
              <tr>
                <th class="p-4">Titre</th>
                <th class="p-4">Formateur</th>
                <th class="p-4">Durée</th>
                <th class="p-4">Statut</th>
                <th class="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="course in filteredCourses" :key="course.id" class="border-t hover:bg-gray-50 transition">
                <td class="p-4 font-medium">{{ course.title }}</td>
                <td class="p-4">{{ course.teacher }}</td>
                <td class="p-4">{{ course.duration }}</td>
                <td class="p-4">
                  <span :class="['px-3 py-1 rounded-full text-xs font-semibold', course.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">
                    {{ course.active ? 'Actif' : 'Inactif' }}
                  </span>
                </td>
                <td class="p-4 text-center space-x-2">
                  <button @click="openModal('view', course)" class="px-3 py-1 text-blue-600 hover:underline">Voir</button>
                  <button @click="openModal('edit', course)" class="px-3 py-1 text-yellow-600 hover:underline">Modifier</button>
                  <button @click="openModal('delete', course)" class="px-3 py-1 text-red-600 hover:underline">Supprimer</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      <!-- Modale -->
      <transition name="fade">
        <div v-if="showModal"  class="fixed inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center z-50">
          <div class="bg-white rounded-xl shadow-lg p-6 max-w-lg w-full">
            <h2 class="text-xl font-bold mb-4">
              {{ modalType === 'view' ? 'Détails du cours' : modalType === 'edit' ? 'Modifier le cours' : 'Supprimer le cours' }}
            </h2>

            <div v-if="modalType === 'view'">
              <p><strong>Titre:</strong> {{ selectedCourse.title }}</p>
              <p><strong>Formateur:</strong> {{ selectedCourse.teacher }}</p>
              <p><strong>Durée:</strong> {{ selectedCourse.duration }}</p>
              <p><strong>Statut:</strong> {{ selectedCourse.active ? 'Actif' : 'Inactif' }}</p>
              <button @click="closeModal" type="button" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Retour</button>
            </div>

            <div v-else-if="modalType === 'edit'">
              <form @submit.prevent="saveEdit">
                <input v-model="selectedCourse.title" class="w-full p-2 border rounded mb-2" />
                <input v-model="selectedCourse.teacher" class="w-full p-2 border rounded mb-2" />
                <input v-model="selectedCourse.duration" class="w-full p-2 border rounded mb-2" />
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="selectedCourse.active" /> Actif
                </label>
                <div class="mt-4 flex justify-end gap-2">
                  <button type="submit" class="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">Enregistrer</button>
                  <button @click="closeModal" type="button" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Annuler</button>
                </div>
              </form>
            </div>

            <div v-else-if="modalType === 'delete'" class="text-center">
              <p>Voulez-vous vraiment supprimer <strong>{{ selectedCourse.title }}</strong> ?</p>
              <div class="mt-4 flex justify-center gap-4">
                <button @click="confirmDelete" class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Supprimer</button>
                <button @click="closeModal" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Annuler</button>
              </div>
            </div>

          </div>
        </div>
      </transition>

    </div>
  </div>
</template>

<script setup>
import Navbar from "@/components/admin/Navbar.vue";
import Sidebar from "@/components/admin/Sidebar.vue";
import { ref, computed } from "vue";

const search = ref("");
const courses = ref([
  { id: 1, title: "Introduction à la Programmation", teacher: "M. Kouassi", duration: "12h", active: true },
  { id: 2, title: "Algorithmique Avancée", teacher: "Mme Adélaïde", duration: "20h", active: true },
  { id: 3, title: "Bases de données SQL", teacher: "M. Yacoubou", duration: "18h", active: false }
]);

const filteredCourses = computed(() => {
  const term = search.value.toLowerCase();
  return courses.value.filter(course => course.title.toLowerCase().includes(term));
});

// Modale
const showModal = ref(false);
const modalType = ref('view'); // view, edit, delete
const selectedCourse = ref({});

const openModal = (type, course) => {
  modalType.value = type;
  selectedCourse.value = { ...course };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

const saveEdit = () => {
  const index = courses.value.findIndex(c => c.id === selectedCourse.value.id);
  if (index !== -1) courses.value[index] = { ...selectedCourse.value };
  closeModal();
};

const confirmDelete = () => {
  courses.value = courses.value.filter(c => c.id !== selectedCourse.value.id);
  closeModal();
};
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
