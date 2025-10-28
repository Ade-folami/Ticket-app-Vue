<template>
  <div class="landing-page">
    <!-- Header -->
    <header class="header">
      <!-- The @click event emits a signal to the parent App.vue to change the current view -->
      <div class="logo" @click="$emit('navigate', 'landing')">TicketApp</div>
      <nav class="nav-links">
        <a href="#features">Features</a>
        <a
          href="#"
          @click.prevent="$emit('navigate', 'auth', { mode: 'login' })"
          >Login</a
        >
        <a
          href="#"
          @click.prevent="$emit('navigate', 'auth', { mode: 'register' })"
          >Get Started</a
        >
      </nav>
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
      <!-- Decorative Elements -->
      <div class="decor-circle-hero"></div>
      <div class="wave-bg"></div>

      <div class="hero-content">
        <h1>The Ultimate Ticket Management Solution.</h1>
        <p>
          Streamline your support, development, and operational tasks with a
          single, powerful platform.
        </p>
        <div class="cta-buttons">
          <a
            href="#"
            class="login-btn"
            @click.prevent="$emit('navigate', 'auth', { mode: 'register' })"
          >
            Login
          </a>
          <a
            href="#"
            class="get-started-btn"
            @click.prevent="$emit('navigate', 'auth', { mode: 'login' })"
          >
            Get started
          </a>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section" id="features">
      <div class="decor-circle-features"></div>
      <div class="page-container">
        <h2 class="text-3xl font-bold mb-6 text-center text-gray-800">
          Key Features
        </h2>
        <div class="features-grid">
          <!-- Feature Box 1 -->
          <div class="feature-box">
            <h3>
              <i class="fas fa-columns"></i>
              Intuitive Boards
            </h3>
            <p>
              Drag and drop tasks between customizable columns (Open, In
              Progress, Done) for seamless workflow management.
            </p>
          </div>
          <!-- Feature Box 2 -->
          <div class="feature-box">
            <h3>
              <i class="fas fa-list-check"></i>
              Priority Tagging
            </h3>
            <p>
              Easily mark tasks with Low, Medium, or High priority, ensuring
              your team focuses on the most critical items first.
            </p>
          </div>
          <!-- Feature Box 3 -->
          <div class="feature-box">
            <h3>
              <i class="fas fa-user-friends"></i>
              Real-Time Collaboration
            </h3>
            <p>Work seamlessly with team members or across multiple devices.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      &copy; {{ new Date().getFullYear() }} TicketApp. All rights reserved.
    </footer>
  </div>
</template>

<script>
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: "LandingPage",
  methods: {
    // This component emits events to the parent App.vue to change the view
  },
};
</script>

<style scoped>
@import "./LandingPage.css";

/* Utility classes to keep Vue template simple */
.text-3xl {
  font-size: 1.875rem;
}
.font-bold {
  font-weight: 700;
}
.mb-6 {
  margin-bottom: 1.5rem;
}
.text-center {
  text-align: center;
}
.text-gray-800 {
  color: #2d3748;
}

/* The global .page-container class is used here for horizontal centering and padding */
.page-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}
</style>
