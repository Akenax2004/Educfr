<template>
  <div class="flex min-h-screen">

    <!-- Sidebar -->
    <Sidebar customClass="sticky top-0 self-start h-[100vh]" />

    <!-- Contenu -->
    <div class="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
 
      <!-- Navbar -->
      <Navbar />

      <!-- MAIN -->
      <main class="flex-1 p-8">

        <h1 class="text-4xl font-extrabold text-gray-800 mb-10 drop-shadow-sm">
          🎓 Tableau de bord éducatif
        </h1>

        

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <!-- CARD -->
          <div class="group relative bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-xl hover:shadow-2xl transition duration-300 hover:-translate-y-1">
            <div class="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center shadow-md group-hover:scale-110 transition">
              <img src="../../assets/users-group.svg" class="w-7">
            </div>
            <h2 class="mt-4 text-gray-600 text-sm uppercase tracking-wider">Étudiants</h2>
            <p class="text-4xl font-extrabold text-gray-900 mt-1">{{ students.length }}</p>
          </div>

          <!-- CARD -->
          <div class="group relative bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-xl hover:shadow-2xl transition duration-300 hover:-translate-y-1">
            <div class="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shadow-md group-hover:scale-110 transition">
              <img src="../../assets/activity.svg" class="w-7">
            </div>
            <h2 class="mt-4 text-gray-600 text-sm uppercase tracking-wider">Cours</h2>
            <p class="text-4xl font-extrabold text-gray-900 mt-1">{{ courses.length }}</p>
          </div>

          <!-- CARD -->
          <div class="group relative bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-xl hover:shadow-2xl transition duration-300 hover:-translate-y-1">
            <div class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shadow-md group-hover:scale-110 transition">
              <img src="../../assets/bar.svg" class="w-7">
            </div>
            <h2 class="mt-4 text-gray-600 text-sm uppercase tracking-wider">Formateurs</h2>
            <p class="text-4xl font-extrabold text-gray-900 mt-1">{{ teachers.length }}</p>
          </div>

          <!-- CARD -->
          <div class="group relative bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-xl hover:shadow-2xl transition duration-300 hover:-translate-y-1">
            <div class="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center shadow-md group-hover:scale-110 transition">
              <img src="../../assets/clock.svg" class="w-7">
            </div>
            <h2 class="mt-4 text-gray-600 text-sm uppercase tracking-wider">Notifications</h2>
            <p class="text-4xl font-extrabold text-gray-900 mt-1">12</p>
          </div>

        </div>

        <!-- ACTIVITÉS RÉCENTES -->
        <div id="activity" class=" mt-14 bg-white/70 backdrop-blur-2xl rounded-2xl shadow-xl p-8 border border-white/40 transition hover:shadow-2xl">
          <h2 class="text-2xl font-semibold text-gray-700 mb-6 flex items-center gap-2">
            🕒 Activités récentes
          </h2>

          <ul class="space-y-5 text-gray-700">
            <li class="flex justify-between pb-3 border-b border-gray-200/50">
              <span class="flex items-center gap-2 text-gray-800">📘 Nouveau cours ajouté</span>
              <span class="text-gray-500 text-sm">Il y a 1h</span>
            </li>

            <li class="flex justify-between pb-3 border-b border-gray-200/50">
              <span class="flex items-center gap-2 text-gray-800">👤 Nouvel étudiant inscrit</span>
              <span class="text-gray-500 text-sm">Il y a 3h</span>
            </li>

            <li class="flex justify-between">
              <span class="flex items-center gap-2 text-gray-800">📝 Devoir soumis</span>
              <span class="text-gray-500 text-sm">Hier</span>
            </li>
          </ul>
        </div>

      </main>

      <!-- LOADER -->
      <div v-if="loading" class="absolute inset-0 bg-white/60 backdrop-blur-xl flex items-center justify-center">
        <div class="flex gap-3">
          <div class="w-4 h-4 bg-indigo-500 rounded-full animate-bounce"></div>
          <div class="w-4 h-4 bg-indigo-600 rounded-full animate-bounce [animation-delay:-.2s]"></div>
          <div class="w-4 h-4 bg-indigo-700 rounded-full animate-bounce [animation-delay:-.4s]"></div>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import Navbar from "@/components/admin/Navbar.vue";
import Sidebar from "@/components/admin/Sidebar.vue";
import { ref, onMounted } from 'vue';
import axios from 'axios';

const students = ref([]);
const courses = ref([]);
const teachers = ref([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const resStudents = await axios.get("https://jsonplaceholder.typicode.com/posts");
    students.value = resStudents.data;

    const resCourses = await axios.get("https://jsonplaceholder.typicode.com/users");
    courses.value = resCourses.data;

    const resTeachers = await axios.get("https://jsonplaceholder.typicode.com/users");
    teachers.value = resTeachers.data;

  } catch (err) {
    console.error("Erreur :", err);
  } finally {
    loading.value = false;
  }
});
</script>
<style>
#activity{
  margin-top: 34px;
}
</style>
