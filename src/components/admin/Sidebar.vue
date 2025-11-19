<template>
  <div :class="customClass">

    <!-- Sidebar -->
    <aside
      :class="[
        'backdrop-blur-xl bg-indigo-700/40 border-r border-white/10 text-white shadow-2xl transition-all duration-300 flex flex-col h-screen',
        isCollapsed ? 'w-20' : 'w-64'
      ]"
    >

      <!-- Logo + toggle -->
      <div class="flex items-center justify-between p-4 border-b border-white/10">
        <span v-if="!isCollapsed" class="text-2xl font-extrabold tracking-wide drop-shadow-lg">
          🎓 Educfr.com
        </span>

        <button
          @click="toggleSidebar"
          class="p-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all duration-200 shadow-md"
        >
          <span v-if="isCollapsed">
            <img src="../../assets/decrease.svg" alt="Déplier" class="w-6 opacity-90" />
          </span>
          <span v-else>
            <img src="../../assets/increase.svg" alt="Plier" class="w-6 opacity-90" />
          </span>
        </button>
      </div>

      <!-- Menu -->
      <nav class="flex-1 p-4 space-y-2">
        <ul class="space-y-2">

          <li v-for="item in menuItems" :key="item.name">
            <RouterLink
              :to="item.path"
              class="group flex items-center gap-3 p-3 rounded-xl relative overflow-hidden transition-all duration-200"
              :class="[
                isCollapsed ? 'justify-center' : '',
                isActiveRoute(item.path)
                  ? 'bg-white/20 shadow-inner'
                  : 'hover:bg-white/10'
              ]"
            >
              <!-- Glow animation -->
              <span
                v-if="isActiveRoute(item.path)"
                class="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-pink-400 to-indigo-400 animate-pulse"
              ></span>

              <!-- Icon -->
              <span class="text-2xl drop-shadow-md">
                {{ item.icon }}
              </span>

              <!-- Text -->
              <span
                v-if="!isCollapsed"
                class="text-md font-medium whitespace-nowrap transition-all duration-300 group-hover:translate-x-1"
              >
                {{ item.name }}
              </span>
            </RouterLink>
          </li>

        </ul>
      </nav>

      <!-- Footer -->
      <div class="p-4 text-sm text-gray-200 border-t border-white/10 bg-white/5 backdrop-blur-md">
        <span v-if="!isCollapsed" class="tracking-wide">
          © 2025 Logo
        </span>
      </div>
    </aside>

  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const isCollapsed = ref(false);
const toggleSidebar = () => (isCollapsed.value = !isCollapsed.value);

const props = defineProps({
  customClass: {
    type: String,
    default: ""
  }
});

const isActiveRoute = (path) => route.path === path;

// MENU ÉDUCATIF
const menuItems = [
  { name: "Dashboard", icon: "🏠", path: "/dashboard" },
  { name: "Étudiants", icon: "👨‍🎓", path: "/etudiants" },
  { name: "Cours", icon: "📘", path: "/cours" },
  { name: "Formateurs", icon: "👩‍🏫", path: "/formateurs" },
  { name: "Devoirs", icon: "📝", path: "/devoirs" },
  { name: "Paramètres", icon: "⚙️", path: "/parametres" }
];
</script>