<template>
  <div>
    <!-- NAVBAR ADAPTÉE AU DASHBOARD ÉDUCATIF -->
    <nav
      class="backdrop-blur-xl bg-white/20 border-b border-white/20 shadow-lg px-6 py-4 flex items-center justify-between sticky top-0 z-50 transition-all"
    >
      <!-- Titre du Tableau de bord -->
      <h1
        class="text-2xl font-extrabold text-indigo-700 tracking-tight hover:scale-105 drop-shadow-sm transition-transform duration-300"
      >
        <RouterLink to="/dashboard">🎓 Logo</RouterLink>
      </h1>

      <!-- Liens Desktop -->
      <ul class="hidden md:flex space-x-10 text-gray-800 font-medium grid grid-cols-4 gap-4">
          <li class="relative px-2 py-1 rounded transition hover:bg-indigo-100 hover:text-indigo-700 transition-transform duration-200 hover:scale-105" v-for="link in links" :key="link.name">
            <RouterLink
              :to="link.path"
              class="relative group transition-all"
            >
              <span class="group-hover:text-indigo-600">{{ link.name }}</span>

              <!-- Trait animé -->
              <span
                class="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 rounded-full group-hover:w-full transition-all duration-300"
              ></span>
            </RouterLink>
          </li>
      </ul>

      <!-- Profil utilisateur -->
      <div class="relative">
        <img
          src="../../assets/user.svg"
          alt="profile"
          class="w-10 h-10 rounded-full cursor-pointer border-2 border-indigo-300 hover:scale-110 hover:shadow-lg transition-all duration-300"
          @click="toggleProfileMenu"
        />

        <!-- Menu Profil -->
        <transition name="fade">
          <div
            v-if="showProfileMenu"
            class="absolute right-0 mt-3 w-56 bg-white/80 backdrop-blur-xl shadow-2xl rounded-xl py-3 border border-white/20 animate-fadeIn"
          >
            <RouterLink
              to="/profil"
              class="flex px-4 py-2 text-gray-700 gap-3 items-center hover:bg-indigo-50 rounded-lg transition"
            >
              <img class="w-5 opacity-80" src="../../assets/profile.svg" /> Profil
            </RouterLink>

            <RouterLink
              to="/parametres"
              class="flex px-4 py-2 text-gray-700 gap-3 items-center hover:bg-indigo-50 rounded-lg transition"
            >
              <img class="w-5 opacity-80" src="../../assets/setting.svg" /> Paramètres
            </RouterLink>

            <div class="border-t my-2 border-gray-200/60"></div>

            <button
              class="flex w-full text-left px-4 py-2 text-red-600 gap-3 items-center hover:bg-red-50 rounded-lg transition"
            >
              <img class="w-5 opacity-80" src="../../assets/logout-svgrepo-com.svg" />
              Déconnexion
            </button>
          </div>
        </transition>
      </div>

      <!-- Bouton Mobile -->
      <button
        @click="toggleMobileMenu"
        class="md:hidden p-2 rounded-xl hover:bg-white/20 border border-white/30 transition backdrop-blur-md"
      >
        <img class="w-6" src="../../assets/list2.svg" alt="menu" />
      </button>
    </nav>

    <!-- Menu Mobile -->
    <transition name="slide-down">
      <div
        v-if="showMobileMenu"
        class="md:hidden bg-white/70 backdrop-blur-xl px-8 pb-6 shadow-lg border-b border-white/20 animate-slideDown"
      >
        <ul class="space-y-4 text-gray-800 font-medium mt-3">
          <li v-for="link in links" :key="link.name">
            <RouterLink
              @click="closeMenus"
              :to="link.path"
              class="block py-2 rounded-xl hover:bg-indigo-50 transition"
            >
              {{ link.name }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from "vue";

const showMobileMenu = ref(false);
const showProfileMenu = ref(false);

const toggleMobileMenu = () => (showMobileMenu.value = !showMobileMenu.value);
const toggleProfileMenu = () => (showProfileMenu.value = !showProfileMenu.value);
const closeMenus = () => {
  showMobileMenu.value = false;
  showProfileMenu.value = false;
};

// Nouveaux liens adaptés à ton dashboard éducatif
const links = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Étudiants", path: "/etudiants" },
  { name: "Cours", path: "/cours" },
  { name: "Formateurs", path: "/formateurs" },
  { name: "Devoirs", path: "/devoirs" },
];
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.35s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
