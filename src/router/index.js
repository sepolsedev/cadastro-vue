import {createRouter, createWebHistory} from 'vue-router'
import CadastroView from '../views/CadastroView.vue'
import ListaUsuariosView from '../views/ListaUsuariosView.vue'

const routes = [
    { path: '/', name: 'cadastro', component: CadastroView },
    { path: '/usuarios', name: 'usuarios', component: ListaUsuariosView },
    // Mesma tela de cadastro, mas já preenchida para editar
    { path: '/editar/:id', name: 'editar', component: CadastroView }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router