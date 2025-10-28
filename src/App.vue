<script>
// --- Import Actual Components ---
// NOTE: These would be imported from their respective files in a real project
import LandingPage from "./LandingPage.vue";
import AuthScreen from "./AuthScreen.vue";
const DashboardPage = {
  template:
    '<section class="page-section dashboard-page-placeholder">Dashboard UI goes here.</section>',
};
const TicketManagement = {
  template:
    '<section class="page-section management-page-placeholder">Ticket Management UI goes here.</section>',
};

export default {
  name: "App",
  components: {
    LandingPage,
    AuthScreen,
    DashboardPage, // Still a placeholder for now
    TicketManagement, // Still a placeholder for now
  },
  data() {
    return {
      currentRoute: "/landing",
      isAuthenticated: false,
      user: null,
      toast: { show: false, message: "", type: "success" },
      // MOCK data storage for tickets will go here later
      tickets: [],
    };
  },
  computed: {
    currentViewComponent() {
      switch (this.currentRoute) {
        case "/landing":
          return "LandingPage";
        case "/auth":
          return "AuthScreen";
        case "/dashboard":
          return "DashboardPage";
        case "/tickets":
          return "TicketManagement";
        default:
          return "LandingPage";
      }
    },
  },
  methods: {
    // --- Navigation Logic ---
    navigate(path) {
      if (["/dashboard", "/tickets"].includes(path) && !this.isAuthenticated) {
        this.showToast("Session required. Please log in.", "error");
        this.currentRoute = "/auth";
        return;
      }
      this.currentRoute = path;
      window.scrollTo(0, 0);
    },

    // --- Session Management ---
    loadSession() {
      const session = localStorage.getItem("ticketapp_session");
      if (session) {
        try {
          const data = JSON.parse(session);
          if (data.token && data.user) {
            this.isAuthenticated = true;
            this.user = data.user;
            return true;
          }
        } catch (e) {
          this.logout(false);
        }
      }
      return false;
    },

    // --- Event handler for AuthScreen.vue success ---
    handleAuthSuccess(user) {
      this.isAuthenticated = true;
      this.user = user;
      this.navigate("/dashboard");
    },

    logout(redirect = true) {
      localStorage.removeItem("ticketapp_session");
      this.isAuthenticated = false;
      this.user = null;
      this.showToast("Logged out successfully.", "info");
      if (redirect) {
        this.navigate("/landing");
      }
    },

    // --- UI Feedback ---
    showToast(message, type = "success") {
      this.toast.message = message;
      this.toast.type = type;
      this.toast.show = true;
      setTimeout(() => {
        this.toast.show = false;
      }, 3000);
    },
  },
  mounted() {
    if (!this.loadSession()) {
      this.navigate("/landing");
    }
  },
};
</script>

<template>
  <div id="app" class="main-container">
    <div v-if="toast.show" :class="['toast', toast.type]">
      {{ toast.message }}
    </div>

    <header v-if="currentRoute !== '/landing'" class="app-header">
      <nav class="nav-bar">
        <div class="logo">TicketApp</div>
        <div class="nav-links" v-if="isAuthenticated">
          <button
            @click="navigate('/dashboard')"
            :class="['nav-link', { active: currentRoute === '/dashboard' }]"
          >
            Dashboard
          </button>
          <button
            @click="navigate('/tickets')"
            :class="['nav-link', { active: currentRoute === '/tickets' }]"
          >
            Tickets
          </button>
        </div>
        <div class="nav-auth">
          <span class="user-display" v-if="user">Hi, {{ user.username }}</span>
          <button @click="logout" class="btn btn-danger" v-if="isAuthenticated">
            Logout
          </button>
          <button @click="navigate('/auth')" class="btn btn-primary" v-else>
            Login
          </button>
        </div>
      </nav>
    </header>

    <main class="content-wrapper">
      <component
        :is="currentViewComponent"
        :isAuthenticated="isAuthenticated"
        :user="user"
        :navigate="navigate"
        :showToast="showToast"
        :logout="logout"
        @auth-success="handleAuthSuccess"
      />
    </main>

    <footer class="app-footer">
      <p>
        &copy; {{ new Date().getFullYear() }} TicketApp. All rights reserved.
      </p>
      <div class="footer-links">
        <button @click="navigate('/landing')" class="link-btn">Home</button>
        <button
          @click="navigate('/auth')"
          class="link-btn"
          v-if="!isAuthenticated"
        >
          Login
        </button>
      </div>
    </footer>
  </div>
</template>
