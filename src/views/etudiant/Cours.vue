<template>
  <div class="flex min-h-screen text-black">

    <!-- Sidebar Étudiant -->
    <SidebarEtudiant customClass="sticky top-0 self-start h-[100vh]" />
    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

      <!-- Navbar Étudiant -->
      <NavbarEtudiant />

      <div class="p-6">

        <!-- Titre -->
        <h1 class="text-3xl font-bold text-indigo-700 mb-6">
          📘 Mes Cours
        </h1>

        <!-- Barre de recherche -->
        <div class="mb-6">
          <input
            v-model="search"
            type="text"
            placeholder="Rechercher un cours..."
            class="w-full md:w-96 p-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <!-- Liste des cours -->
        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <div
            v-for="course in filteredCourses"
            :key="course.id"
            class="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition group border border-gray-200"
          >
            <div class="flex items-center justify-between mb-3">
              <h2 class="text-xl font-bold text-gray-800 group-hover:translate-x-1 transition">
                {{ course.title }}
              </h2>

              <span
                class="px-3 py-1 rounded-full text-xs font-semibold"
                :class="course.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
              >
                {{ course.active ? 'Actif' : 'Inactif' }}
              </span>
            </div>

            <p class="text-gray-600 text-sm mb-4">
              👩‍🏫 Formateur : <span class="font-medium">{{ course.teacher }}</span>
            </p>

            <p class="text-gray-500 text-sm mb-4">
              ⏳ Durée : {{ course.duration }}
            </p>

            <!-- Bouton Voir le cours -->
            <RouterLink
              :to="`/etudiant/cours/${course.id}`"
              class="mt-2 inline-block bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm shadow hover:bg-indigo-700 transition"
            >
              📖 Ouvrir le cours
            </RouterLink>
          </div>
        </div>

        <!-- Aucun résultat -->
        <p
          v-if="filteredCourses.length === 0"
          class="text-gray-500 text-center mt-10 text-lg"
        >
          Aucun cours trouvé ❌
        </p>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import SidebarEtudiant from "@/components/etudiant/SidebarEtudiant.vue";
import NavbarEtudiant from "@/components/etudiant/NavbarEtudiant.vue";

const search = ref("");

// Cours de l'étudiant (exemple)
const courses = ref([
  { id: 1, title: "Programmation Web", teacher: "M. Dupont", duration: "12h", active: true },
  { id: 2, title: "Algorithmique", teacher: "Mme Akiba", duration: "10h", active: true },
  { id: 3, title: "Cybersécurité", teacher: "M. Yao", duration: "18h", active: false },
  { id: 4, title: "Réseaux", teacher: "Mme Tokpa", duration: "16h", active: true }
]);

// Filtre dynamique
const filteredCourses = computed(() => {
  const t = search.value.toLowerCase();
  return courses.value.filter(c =>
    c.title.toLowerCase().includes(t)
  );
});
</script>
