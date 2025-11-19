<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar -->
      <Navbar />
      <main class="p-6">
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">➕ Ajouter un cours</h1>

        <form @submit.prevent="submitForm" class="bg-white shadow-lg rounded-xl p-6 max-w-2xl">

          <!-- Titre du cours -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Titre du cours</label>
            <input
              v-model="course.title"
              type="text"
              placeholder="Entrez le titre du cours"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            />
          </div>

          <!-- Formateur -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Formateur</label>
            <select
              v-model="course.instructor"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            >
              <option disabled value="">Sélectionner un formateur</option>
              <option v-for="f in instructors" :key="f.id" :value="f.name">{{ f.name }}</option>
            </select>
          </div>

          <!-- Description -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Description</label>
            <textarea
              v-model="course.description"
              placeholder="Description du cours"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              rows="4"
            ></textarea>
          </div>

          <!-- Statut -->
          <div class="mb-4 flex items-center gap-3">
            <input
              v-model="course.active"
              type="checkbox"
              id="active"
              class="w-5 h-5 accent-indigo-600"
            />
            <label for="active" class="text-gray-700 font-medium">Actif</label>
          </div>

          <!-- Bouton Submit -->
          <div class="mt-6">
            <button
              type="submit"
              class="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition"
            >
              Ajouter
            </button>
          </div>

        </form>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Sidebar from "@/components/admin/Sidebar.vue";
import Navbar from "@/components/admin/Navbar.vue";

const instructors = ref([
  { id: 1, name: "Jean Dupont" },
  { id: 2, name: "Sophie Akiba" },
  { id: 3, name: "Martin Agossou" },
  { id: 4, name: "Laura Tokpa" }
]);

const course = ref({
  title: "",
  instructor: "",
  description: "",
  active: true
});

const submitForm = () => {
  console.log("Nouveau cours ajouté :", course.value);
  alert(`Cours ${course.value.title} ajouté avec succès !`);
  // Ici tu peux intégrer la logique pour envoyer au backend (Axios / Laravel)
  course.value = { title: "", instructor: "", description: "", active: true };
};
</script>