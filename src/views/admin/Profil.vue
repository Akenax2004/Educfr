<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar -->
      <Navbar />

      <div class="p-6 max-w-6xl mx-auto">

        <!-- Titre -->
        <h1 class="text-3xl font-bold text-indigo-700 mb-8 flex items-center gap-2">
          👤 Profil Administrateur
        </h1>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

          <!-- Carte gauche (profil) -->
          <div class="bg-white shadow-xl rounded-2xl p-6 flex flex-col items-center border">

            <!-- Avatar -->
            <img
              src="../../assets/user.svg"
              class="w-32 h-32 rounded-full border-4 border-indigo-300 shadow-md mb-4"
            />

            <h2 class="text-xl font-bold text-gray-900">{{ admin.nom }}</h2>
            <p class="text-gray-600">{{ admin.role }}</p>

            <!-- Bouton Modifier -->
            <button
              @click="showEdit = true"
              class="mt-6 w-full py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-md transition"
            >
              Modifier Profil
            </button>

          </div>

          <!-- Carte droite (informations) -->
          <div class="md:col-span-2 bg-white shadow-xl rounded-2xl p-6 border">
            <h2 class="text-lg font-semibold text-gray-700 mb-6">Informations du compte</h2>

            <!-- Liste des infos -->
            <div class="space-y-5">
              <InfoLine label="Nom complet" :value="admin.nom" />
              <InfoLine label="Email" :value="admin.email" />
              <InfoLine label="Téléphone" :value="admin.telephone" />
              <InfoLine label="Rôle" :value="admin.role" />
              <InfoLine label="Dernière connexion" :value="admin.lastLogin" />
              <InfoLine label="ID Administrateur" :value="admin.adminId" />
            </div>

            <h2 class="text-lg font-semibold text-gray-700 mt-8 mb-4">Permissions</h2>
            <ul class="space-y-2">
              <li v-for="p in admin.permissions" :key="p" class="flex items-center gap-2 text-indigo-700">
                ✔️ <span class="text-gray-800">{{ p }}</span>
              </li>
            </ul>

          </div>

        </div>

        <!-- MODALE MODIFICATION -->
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
                  v-model="admin.nom"
                  class="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              <div>
                <label class="text-gray-600 font-medium">Email</label>
                <input
                  v-model="admin.email"
                  type="email"
                  class="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              <div>
                <label class="text-gray-600 font-medium">Téléphone</label>
                <input
                  v-model="admin.telephone"
                  class="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              <div class="flex justify-end gap-3">
                <button
                  @click="showEdit = false"
                  type="button"
                  class="px-5 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition"
                >
                  Annuler
                </button>

                <button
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
import Sidebar from "@/components/admin/Sidebar.vue";
import Navbar from "@/components/admin/Navbar.vue";

// Composant réutilisable pour afficher une ligne (label + valeur)
const InfoLine = {
  props: ["label", "value"],
  template: `
    <div class="flex justify-between border-b pb-2">
      <span class="text-gray-500 font-medium">{{ label }}</span>
      <span class="font-semibold text-gray-900">{{ value }}</span>
    </div>
  `,
};

const showEdit = ref(false);

const admin = ref({
  nom: "Admin Principal",
  email: "admin@educfr.com",
  telephone: "+229 91 11 22 33",
  role: "Administrateur Principal",
  adminId: "ADM-2025-001",
  lastLogin: "Aujourd'hui à 08:47",
  permissions: [
    "Gérer les étudiants",
    "Gérer les cours",
    "Gérer les formateurs",
    "Gérer les devoirs",
    "Accès complet au dashboard",
  ],
});

const saveProfile = () => {
  showEdit.value = false;
  alert("Profil administrateur mis à jour !");
};
</script>
