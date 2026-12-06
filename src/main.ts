import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import 'flowbite'
import { createRouter, createWebHistory } from 'vue-router'
import UserRegisterView from './components/User/UserRegisterView.vue'
import UserLoginView from './components/User/UserLoginView.vue'
import DashboardView from './components/Dashboard/DashboardView.vue'
import AppointmentCreateView from './components/Appointment/AppointmentCreateView.vue'
import PetCreateView from './components/Pet/PetCreateView.vue'


const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path:"/auth/register",
            component: UserRegisterView
        },
        {
            path:"/auth/login",
            component: UserLoginView
        },
        {
            path: "/dashboard",
            component: DashboardView,
            children: [
                {
                    path: "appointments",
                    component: AppointmentCreateView
                },
                {
                    path: 'pets',
                    component: PetCreateView
                }
            ]

        }
    ]
})


const pinia = createPinia()
createApp(App).use(pinia).use(router).mount('#app')