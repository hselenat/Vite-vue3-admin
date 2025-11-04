import {createRouter, createWebHashHistory} from "vue-router";

const routers = [
  {
    path: "/",
    name: "layout",
    redirect: "/login",
    component: () => import("@/views/layout/index.vue"),
    children: [
      {
        path: "/welcome",
        name: "welcome",
        component: () => import("@/views/welcome/index.vue"),
      },
      {
        path: "redirect/:pathMatch(.*)*",
        name: "redirect",
        component: () => import("@/views/redirect/index.vue"),
      },
      {
        path: "/404",
        name: "404",
        component: () => import("@/views/404/index.vue"),
      },
    ],
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/login/index.vue"),
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routers,
});

export default router;
