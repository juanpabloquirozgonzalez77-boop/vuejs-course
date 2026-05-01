import { createRouter, createWebHistory} from "vue-router";
import Home from './components/home.vue'
import Login from './components/login.vue'
import SignUp from './components/signup.vue'


const routes = [
    {
        name: 'Home',
        path: '/',
        component: Home
    },
    {
        name: 'Login',
        path: '/login',
        component: Login
    },
 {
        name: 'SignUp',
        path: '/signup',
        component: SignUp
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;