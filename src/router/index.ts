import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import About from "@/views/About.vue";
import Contact from "@/views/Contact.vue";
import Project from "@/views/Project.vue";
import Skill from "@/views/Skill.vue";
export const routes = [
    {
        path: '/',
        name: 'homepage',
        component: HomeView
    },
    {
        path: '/about',
        name: 'about',
        component: About
    },
    {
        path: '/contact',
        name: 'contact',
        component: Contact
    },
    {
        path: '/projects',
        name: 'projects',
        component: Project
    },
    {
        path: '/skills',
        name: 'skills',
        component: Skill
    },

];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
