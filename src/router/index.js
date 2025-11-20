import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/admin/Dashboard.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Etudiants from '../views/admin/Etudiants.vue'
import Parametres from '../views/admin/Parametres.vue'
import Profil from '../views/admin/Profil.vue'
import Cours from '../views/admin/Cours.vue'
import Home from '../views/admin/Home.vue'
import Formateurs from '@/views/admin/Formateurs.vue'
import Devoirs from '@/views/admin/Devoirs.vue'
import AjoutEtudiant from '@/views/admin/AjoutEtudiant.vue'
import AjoutCours from '@/views/admin/AjoutCours.vue'
import AjoutFormateurs from '@/views/admin/AjoutFormateurs.vue'
import AjoutDevoirs from '@/views/admin/AjoutDevoirs.vue'
import Dashboardetu from '@/views/etudiant/Dashboard.vue'
import Coursetu from '@/views/etudiant/Cours.vue'
import Devoirsetu from '@/views/etudiant/Devoirs.vue'
import Notes from '@/views/etudiant/Notes.vue'
import Profiletu from '@/views/etudiant/Profiletu.vue'
import DashboardProf from '@/views/prof/Dashboard.vue'
import CoursProf from '@/views/prof/Cours.vue'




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
  { path: '/etudiant/dashboard', name: 'Dashboardetu', component: Dashboardetu },
  { path: '/etudiant/cours', name: 'Coursetu', component: Coursetu },
  { path: '/etudiant/devoirs', name: 'Devoirsetu', component: Devoirsetu },
  { path: '/etudiant/notes', name: 'Notes', component: Notes },
  { path: '/etudiant/profil', name: 'Profiletu', component: Profiletu },
  { path: '/prof/dashboard', name: 'DashboardProf', component: DashboardProf },
  { path: '/prof/cours', name: 'CoursProf', component: CoursProf },

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
