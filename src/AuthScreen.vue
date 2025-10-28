<template>
  <section class="page-section auth-page">
    <!-- Decorative Circle (Required Design Element) -->
    <div class="decorative-circle auth-circle"></div>

    <div class="auth-card">
      <h2>
        {{
          authMode === "login" ? "Login to TicketApp" : "Sign Up for TicketApp"
        }}
      </h2>
      <form @submit.prevent="handleAuth" class="auth-form">
        <div class="form-group">
          <label for="username">Username</label>
          <input
            id="username"
            type="text"
            v-model="form.username"
            required
            aria-required="true"
            :disabled="isSubmitting"
          />
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            type="password"
            v-model="form.password"
            required
            aria-required="true"
            :disabled="isSubmitting"
          />
        </div>

        <p v-if="form.error" class="error-message">{{ form.error }}</p>

        <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
          <span v-if="!isSubmitting">{{
            authMode === "login" ? "Login" : "Sign Up"
          }}</span>
          <span v-else>Processing...</span>
        </button>
      </form>

      <p class="auth-footer">
        {{ authMode === "login" ? "New user?" : "Already have an account?" }}
        <button @click="toggleMode" class="link-btn" :disabled="isSubmitting">
          {{ authMode === "login" ? "Create an Account" : "Login Here" }}
        </button>
      </p>
      <p class="test-creds">
        Test Credentials: <strong>test</strong> / <strong>password</strong>
      </p>
    </div>
  </section>
</template>

<script>
export default {
  name: "AuthScreen",
  props: ["navigate", "showToast"],
  data() {
    return {
      authMode: "login", // 'login' or 'signup'
      isSubmitting: false,
      form: {
        username: "test",
        password: "password",
        error: "",
      },
    };
  },
  methods: {
    toggleMode() {
      this.authMode = this.authMode === "login" ? "signup" : "login";
      this.form.error = "";
    },

    setSession(user) {
      // Mock token creation and session storage (Required by task)
      const token = `mock-token-${user.id}-${Date.now()}`;
      localStorage.setItem(
        "ticketapp_session",
        JSON.stringify({ token, user })
      );

      this.form = { username: "", password: "", error: "" };
      this.showToast(`Welcome, ${user.username}!`, "success");

      // Emit event to App.vue to update global state and redirect
      this.$emit("auth-success", user);
    },

    async handleAuth() {
      this.isSubmitting = true;
      this.form.error = "";

      const { username, password } = this.form;

      // Simulate Network Delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (!username || !password) {
        this.form.error = "Username and password are required.";
        this.isSubmitting = false;
        return;
      }

      if (this.authMode === "login") {
        // Mock Login API:
        if (username === "test" && password === "password") {
          this.setSession({ id: 1, username: "TestUser" });
        } else {
          this.form.error = "Invalid username or password.";
          this.showToast("Login failed. Check your credentials.", "error");
        }
      } else {
        // Signup
        // Mock Signup API: Always succeeds with a new mock user
        this.setSession({ id: Date.now(), username });
      }
      this.isSubmitting = false;
    },
  },
};
</script>

<style scoped>
@import "./AuthScreen.css";
</style>
