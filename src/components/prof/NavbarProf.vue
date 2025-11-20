<template>
  <nav
    class="backdrop-blur-xl bg-white/20 border-b border-white/20 shadow-lg px-6 py-4 flex items-center justify-between sticky top-0 z-50"
  >
    <!-- Logo / Retour dashboard -->
    <h1
      class="text-2xl font-extrabold text-indigo-700 tracking-tight hover:scale-105 transition-transform"
    >
      <RouterLink to="/prof/dashboard">👨‍🏫 ProfZone</RouterLink>
    </h1>

    <!-- MENU DESKTOP -->
    <ul class="hidden md:flex space-x-10 text-gray-800 font-medium">
      <li
        v-for="link in links"
        :key="link.name"
        class="relative px-2 py-1 rounded hover:bg-indigo-100 hover:text-indigo-700 transition-all duration-200 hover:scale-105"
      >
        <RouterLink :to="link.path" class="group">
          <span>{{ link.name }}</span>

          <!-- Trait animé -->
          <span
            class="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 rounded-full group-hover:w-full transition-all duration-300"
          ></span>
        </RouterLink>
      </li>
    </ul>

    <!-- PROFIL -->
    <div class="relative">
      <img
        src="@/assets/user.svg"
        class="w-10 h-10 rounded-full cursor-pointer border-2 border-indigo-300 hover:scale-110 transition-all"
        @click="showProfileMenu = !showProfileMenu"
      />

      <transition name="fade">
        <div
          v-if="showProfileMenu"
          class="absolute right-0 mt-3 w-56 bg-white/80 backdrop-blur-xl shadow-2xl rounded-xl py-3 border border-white/20 animate-fadeIn"
        >
          <RouterLink
            to="/prof/profil"
            class="flex px-4 py-2 gap-3 items-center hover:bg-indigo-50 rounded-lg"
          >
            <img class="w-5 opacity-80" src="@/assets/profile.svg" /> Profil
          </RouterLink>

          <RouterLink
            to="/prof/parametres"
            class="flex px-4 py-2 gap-3 items-center hover:bg-indigo-50 rounded-lg"
          >
            <img class="w-5 opacity-80" src="@/assets/setting.svg" /> Paramètres
          </RouterLink>

          <div class="border-t my-2 border-gray-200/60"></div>

          <button
            class="flex w-full text-left px-4 py-2 text-red-600 gap-3 hover:bg-red-50 rounded-lg"
          >
            <img class="w-5 opacity-80" src="@/assets/logout-svgrepo-com.svg" />
            Déconnexion
          </button>
        </div>
      </transition>
    </div>

    <!-- MENU MOBILE -->
    <button
      @click="showMobileMenu = !showMobileMenu"
      class="md:hidden p-2 rounded-xl hover:bg-white/20 border border-white/30 transition backdrop-blur-md"
    >
      <img class="w-6" src="@/assets/list2.svg" alt="menu" />
    </button>
  </nav>

  <!-- MENU MOBILE -->
  <transition name="slide-down">
    <div
      v-if="showMobileMenu"
      class="md:hidden bg-white/70 backdrop-blur-xl px-8 pb-6 shadow-lg border-b border-white/20"
    >
      <ul class="space-y-4 text-gray-800 font-medium mt-3">
        <li v-for="link in links" :key="link.name">
          <RouterLink
            :to="link.path"
            @click="showMobileMenu = false"
            class="block py-2 rounded-xl hover:bg-indigo-50 transition"
          >
            {{ link.name }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </transition>
</template>

<script setup>
import { ref } from "vue";

const showMobileMenu = ref(false);
const showProfileMenu = ref(false);

const links = [
  { name: "Dashboard", path: "/prof/dashboard" },
  { name: "Mes cours", path: "/prof/cours" },
  { name: "Étudiants", path: "/prof/etudiants" },
  { name: "Devoirs", path: "/prof/devoirs" },
  { name: "Notes", path: "/prof/notes" },
];
</script>
