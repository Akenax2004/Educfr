<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar -->
      <Navbar />

      <main class="p-6">
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">➕ Ajouter un étudiant</h1>

        <form @submit.prevent="submitForm" class="bg-white shadow-lg rounded-xl p-6 max-w-2xl">

          <!-- Nom -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Nom complet</label>
            <input
              v-model="student.name"
              type="text"
              placeholder="Entrez le nom de l'étudiant"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            />
          </div>

          <!-- Email -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Email</label>
            <input
              v-model="student.email"
              type="email"
              placeholder="exemple@domaine.com"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            />
          </div>

          <!-- Niveau -->
          <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Niveau</label>
            <select
              v-model="student.level"
              class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              required
            >
              <option disabled value="">Sélectionner le niveau</option>
              <option>Débutant</option>
              <option>Intermédiaire</option>
              <option>Avancé</option>
            </select>
          </div>

          <!-- Statut -->
          <div class="mb-4 flex items-center gap-3">
            <input
              v-model="student.active"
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

const student = ref({
  name: "",
  email: "",
  level: "",
  active: true
});

const submitForm = () => {
  console.log("Nouvel étudiant ajouté :", student.value);
  alert(`Étudiant ${student.value.name} ajouté avec succès !`);
  // Ici, tu peux ajouter la logique pour envoyer au backend (Axios / Laravel)
  student.value = { name: "", email: "", level: "", active: true };
};
</script>