<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar Étudiant -->
    <SidebarEtudiant class="sticky top-0 self-start h-screen" />
    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar Étudiant -->
      <NavbarEtudiant />
    <div class="p-6 max-w-5xl mx-auto">
      <!-- Titre -->
      <h1 class="text-3xl font-bold text-gray-800 mb-8">👤 Mon Profil</h1>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

        <!-- Informations principales -->
        <div class="md:col-span-1 bg-white shadow-xl rounded-2xl p-6 flex flex-col items-center">
          <!-- Avatar -->
          <img
            src="../../assets/user.svg"
            alt="photo"
            class="w-32 h-32 rounded-full border-4 border-indigo-300 shadow-md mb-4"
          />

          <h2 class="text-xl font-bold text-gray-800">{{ profile.nom }}</h2>
          <p class="text-gray-600 italic">{{ profile.role }}</p>

          <div class="w-full mt-6">
            <button
              @click="showEdit = true"
              class="w-full py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-md transition"
            >
              Modifier Profil
            </button>
          </div>
        </div>

        <!-- Détails -->
        <div class="md:col-span-2 bg-white shadow-xl rounded-2xl p-6">
          <h2 class="text-lg font-semibold text-gray-700 mb-4">Informations personnelles</h2>

          <div class="space-y-4">

            <div class="flex justify-between">
              <span class="text-gray-500 font-medium">Nom complet :</span>
              <span class="font-semibold">{{ profile.nom }}</span>
            </div>

            <div class="flex justify-between">
              <span class="text-gray-500 font-medium">Email :</span>
              <span class="font-semibold">{{ profile.email }}</span>
            </div>

            <div class="flex justify-between">
              <span class="text-gray-500 font-medium">Téléphone :</span>
              <span class="font-semibold">{{ profile.telephone }}</span>
            </div>

            <div class="flex justify-between">
              <span class="text-gray-500 font-medium">Matricule :</span>
              <span class="font-semibold">{{ profile.matricule }}</span>
            </div>

            <div class="flex justify-between">
              <span class="text-gray-500 font-medium">Filière :</span>
              <span class="font-semibold">{{ profile.filiere }}</span>
            </div>

            <div class="flex justify-between">
              <span class="text-gray-500 font-medium">Niveau :</span>
              <span class="font-semibold">{{ profile.niveau }}</span>
            </div>

          </div>
        </div>
      </div>

      <!-- Modifier profil (Modal) -->
      <div
        v-if="showEdit"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4"
      >
        <div class="bg-white p-6 rounded-2xl shadow-xl w-full max-w-lg">
          <h2 class="text-xl font-bold text-gray-700 mb-4">Modifier Profil</h2>

          <form class="space-y-5">

            <div>
              <label class="text-gray-600 font-medium">Nom complet</label>
              <input
                v-model="profile.nom"
                class="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div>
              <label class="text-gray-600 font-medium">Téléphone</label>
              <input
                v-model="profile.telephone"
                class="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div>
              <label class="text-gray-600 font-medium">Email</label>
              <input
                v-model="profile.email"
                type="email"
                class="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div class="flex justify-end gap-3 mt-6">
              <button
                @click="showEdit = false"
                type="button"
                class="px-5 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                @click.prevent="saveProfile"
                class="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import NavbarEtudiant from "@/components/etudiant/NavbarEtudiant.vue";
import SidebarEtudiant from "@/components/etudiant/SidebarEtudiant.vue";

const showEdit = ref(false);

const profile = ref({
  nom: "Axel Akanro",
  role: "Étudiant",
  email: "axel@example.com",
  telephone: "+229 01 23 45 67",
  matricule: "ETD-2025-014",
  filiere: "Informatique",
  niveau: "Licence 2"
});

const saveProfile = () => {
  showEdit.value = false;
  alert("Profil mis à jour !");
};
</script>
