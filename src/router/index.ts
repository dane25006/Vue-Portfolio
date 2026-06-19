import { createWebHashHistory, createRouter } from "vue-router";
import Homepage from "@/views/Homepage.vue";
import NotFoundView from "@/views/NotFoundView.vue";

const routes = [
    {
        path: "/",
        name: "home",
        component: Homepage,
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: NotFoundView,
    }
]


export const router = createRouter({
    history:createWebHashHistory(),
    routes,
})