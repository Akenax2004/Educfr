import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Etudiants from '../views/Etudiants.vue'
import Parametres from '../views/Parametres.vue'
import Profil from '../views/Profil.vue'
import Cours from '../views/Cours.vue'
import Home from '../views/Home.vue'
import Formateurs from '@/views/Formateurs.vue'
import Devoirs from '@/views/Devoirs.vue'
import AjoutEtudiant from '@/views/AjoutEtudiant.vue'
import AjoutCours from '@/views/AjoutCours.vue'
import AjoutFormateurs from '@/views/AjoutFormateurs.vue'
import AjoutDevoirs from '@/views/AjoutDevoirs.vue'

const routes = [
  { path: '/', name: 'Login', component: Login },
  { path: '/home', name: 'Hogin', component: Home },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/register', name: 'Register', component: Register },
  { path: '/etudiants', name: 'Etudiants', component: Etudiants },
  { path: '/parametres', name: 'Parametres', component: Parametres },
  { path: '/profil', name: 'Profil', component: Profil },
  { path: '/cours', name: 'Cours', component: Cours },
  { path: '/devoirs', name: 'Devoirs', component: Devoirs },
  { path: '/formateurs', name: 'Formateurs', component: Formateurs },
  { path: '/etudiants/ajout', name: 'AjoutEtudiant', component: AjoutEtudiant },
  { path: '/cours/ajout', name: 'AjoutCours', component: AjoutCours },
  { path: '/formateurs/ajout', name: 'AjoutFormateurs', component: AjoutFormateurs },
  { path: '/devoirs/ajout', name: 'AjoutDevoirs', component: AjoutDevoirs },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
