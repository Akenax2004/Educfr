<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar -->
      <Navbar />

      <main class="p-6">
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">➕ Ajouter un devoir</h1>

        <form @submit.prevent="submitForm" class="bg-white shadow-lg rounded-xl p-6 max-w-2xl">

          <!-- Titre du devoir -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Titre du devoir</label>
            <input
              v-model="assignment.title"
              type="text"
              placeholder="Entrez le titre du devoir"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            />
          </div>

          <!-- Cours associé -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Cours associé</label>
            <select
              v-model="assignment.course"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            >
              <option disabled value="">Sélectionner un cours</option>
              <option v-for="c in courses" :key="c.id" :value="c.title">{{ c.title }}</option>
            </select>
          </div>

          <!-- Date limite -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Date limite</label>
            <input
              v-model="assignment.dueDate"
              type="date"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            />
          </div>

          <!-- Description -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Description</label>
            <textarea
              v-model="assignment.description"
              placeholder="Description du devoir"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              rows="4"
            ></textarea>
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

const courses = ref([
  { id: 1, title: "Mathématiques" },
  { id: 2, title: "Physique" },
  { id: 3, title: "Informatique" },
  { id: 4, title: "Anglais" }
]);

const assignment = ref({
  title: "",
  course: "",
  dueDate: "",
  description: ""
});

const submitForm = () => {
  console.log("Nouveau devoir ajouté :", assignment.value);
  alert(`Devoir ${assignment.value.title} ajouté avec succès !`);
  // Ici tu peux ajouter la logique pour envoyer au backend (Axios / Laravel)
  assignment.value = { title: "", course: "", dueDate: "", description: "" };
};
</script>
