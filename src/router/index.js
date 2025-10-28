import { createRouter, createWebHistory } from "vue-router";

// We import the Vue components we are building
import LandingPage from "../LandingPage.vue";
import AuthPage from "../AuthPage.vue";
import DashboardPage from "../DashboardPage.vue";

// --- Auth Helper for Router Guard ---
// This is a temporary mock check used by the router guard until we fully integrate
// the Firebase real-time auth state in a later step.
const isAuthenticated = () => {
  // Check for a mock token created during login/signup
  return !!localStorage.getItem("mock-user-session");
};
// --- End Auth Helper ---

const routes = [
  {
    path: "/",
    name: "Landing",
    component: LandingPage,
    meta: { requiresAuth: false },
  },
  {
    // This route uses a dynamic segment (:mode) to switch between 'login' and 'signup'
    // within the same AuthPage component (e.g., /auth/login, /auth/signup)
    path: "/auth/:mode(login|signup)",
    name: "Auth",
    component: AuthPage,
    meta: { requiresAuth: false },
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: DashboardPage,
    meta: { requiresAuth: true }, // This route is protected
  },
  // Redirect any unknown routes to the landing page
  {
    path: "/:catchAll(.*)",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Global Navigation Guard
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    // If the route requires authentication and the user is not logged in, redirect to login
    next({ name: "Auth", params: { mode: "login" } });
  } else {
    // Otherwise, proceed to the requested route
    next();
  }
});

export default router;
