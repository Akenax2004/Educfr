<template>
  <aside
    :class="[
      'backdrop-blur-xl bg-indigo-700/40 border-r border-white/10 text-white shadow-2xl transition-all duration-300 flex flex-col h-screen',
      isCollapsed ? 'w-20' : 'w-64'
    ]"
  >

    <!-- Logo + Toggle -->
    <div class="flex items-center justify-between p-4 border-b border-white/10">
      <span v-if="!isCollapsed" class="text-2xl font-extrabold tracking-wide">
        🎓 Étudiant
      </span>

      <button
        @click="toggleSidebar"
        class="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
      >
        <span v-if="isCollapsed"><img src="../../assets/decrease.svg" alt="Déplier" class="w-6 opacity-90" /></span>
        <span v-else><img src="../../assets/increase.svg" alt="Plier" class="w-6 opacity-90" /></span>
      </button>
    </div>

    <!-- Menu -->
    <nav class="flex-1 p-4 space-y-2">
      <ul class="space-y-2">
        <li v-for="item in studentMenu" :key="item.name">
          <RouterLink
            :to="item.path"
            class="group flex items-center gap-3 p-3 rounded-xl transition relative"
            :class="[
              isCollapsed ? 'justify-center' : '',
              isActiveRoute(item.path)
                ? 'bg-white/20 shadow-inner'
                : 'hover:bg-white/10'
            ]"
          >
            <span class="text-2xl">{{ item.icon }}</span>

            <span
              v-if="!isCollapsed"
              class="text-md font-medium whitespace-nowrap"
            >
              {{ item.name }}
            </span>
          </RouterLink>
        </li>
      </ul>
    </nav>

    <!-- Footer -->
    <div class="p-4 text-sm text-gray-200 border-t border-white/10 bg-white/5">
      <span v-if="!isCollapsed">© 2025 Étudiant</span>
    </div>

  </aside>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";

const isCollapsed = ref(false);
const route = useRoute();

const toggleSidebar = () => (isCollapsed.value = !isCollapsed.value);

const isActiveRoute = (path) => route.path === path;

const studentMenu = [
  { name: "Dashboard", icon: "🏠", path: "/etudiant/dashboard" },
  { name: "Mes cours", icon: "📘", path: "/etudiant/cours" },
  { name: "Mes devoirs", icon: "📝", path: "/etudiant/devoirs" },
  { name: "Mes notes", icon: "⭐", path: "/etudiant/notes" },
  { name: "Profil", icon: "👤", path: "/etudiant/profil" }
];
</script>
