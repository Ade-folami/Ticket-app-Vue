<template>
  <section class="page-section dashboard-page">
    <header class="dashboard-header">
      <h1>Welcome back, {{ currentUser.username }}!</h1>
      <button @click="openModal('createTicket')" class="btn btn-primary">
        + Create New Ticket
      </button>
    </header>

    <!-- Kanban Board Layout -->
    <div class="kanban-board">
      <div
        v-for="status in statuses"
        :key="status.key"
        :class="['kanban-column', status.key]"
      >
        <h2>{{ status.name }} ({{ filteredTickets(status.key).length }})</h2>

        <!-- Ticket List -->
        <div class="ticket-list">
          <div
            v-for="ticket in filteredTickets(status.key)"
            :key="ticket.id"
            class="ticket-card"
          >
            <h3>{{ ticket.title }}</h3>
            <p class="ticket-description">{{ ticket.description }}</p>
            <div class="ticket-meta">
              <span :class="['priority', ticket.priority.toLowerCase()]">{{
                ticket.priority
              }}</span>
              <span class="date">{{ ticket.date }}</span>
            </div>

            <!-- Status Controls -->
            <div class="ticket-actions">
              <button
                v-if="status.key !== 'open'"
                @click="moveTicket(ticket.id, 'open')"
                class="btn btn-action prev-btn"
                title="Move to Open"
              >
                Open
              </button>
              <button
                v-if="status.key !== 'inProgress'"
                @click="moveTicket(ticket.id, 'inProgress')"
                class="btn btn-action next-btn"
                title="Move to In Progress"
              >
                In Progress
              </button>
              <button
                v-if="status.key !== 'closed'"
                @click="moveTicket(ticket.id, 'closed')"
                class="btn btn-action success-btn"
                title="Move to Closed"
              >
                Closed
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Ticket Modal -->
    <div
      v-if="modals.createTicket"
      class="modal-overlay"
      @click.self="closeModal('createTicket')"
    >
      <div class="modal-content">
        <h3>Create New Ticket</h3>
        <form @submit.prevent="addTicket">
          <div class="form-group">
            <label for="newTitle">Title</label>
            <input
              id="newTitle"
              type="text"
              v-model="newTicket.title"
              required
            />
          </div>
          <div class="form-group">
            <label for="newDescription">Description</label>
            <textarea
              id="newDescription"
              v-model="newTicket.description"
              required
            ></textarea>
          </div>
          <div class="form-group">
            <label for="newPriority">Priority</label>
            <select id="newPriority" v-model="newTicket.priority" required>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div class="modal-actions">
            <button type="submit" class="btn btn-primary">Save Ticket</button>
            <button
              type="button"
              @click="closeModal('createTicket')"
              class="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "DashboardPage",
  props: ["currentUser", "showToast"],
  data() {
    return {
      // Required statuses for the Kanban board
      statuses: [
        { key: "open", name: "Open" },
        { key: "inProgress", name: "In Progress" },
        { key: "closed", name: "Closed" },
      ],
      // Mock Ticket Data (Will eventually be Firestore data)
      tickets: [
        {
          id: 1,
          title: "Implement Auth Screen",
          description:
            "Need to build the login/signup form and session handling.",
          status: "closed",
          priority: "High",
          date: "Oct 25",
        },
        {
          id: 2,
          title: "Design Kanban Board Layout",
          description: "Create the responsive CSS grid for the three columns.",
          status: "inProgress",
          priority: "Medium",
          date: "Oct 26",
        },
        {
          id: 3,
          title: "Setup Firestore Connection",
          description:
            "Integrate Firebase SDK and initialize database connection.",
          status: "open",
          priority: "High",
          date: "Oct 28",
        },
        {
          id: 4,
          title: "Add Toast Notifications",
          description: "Implement the reusable toast component.",
          status: "open",
          priority: "Low",
          date: "Oct 28",
        },
      ],
      modals: {
        createTicket: false,
      },
      newTicket: {
        title: "",
        description: "",
        priority: "Medium",
      },
    };
  },
  methods: {
    // Filters tickets for a specific column status
    filteredTickets(statusKey) {
      return this.tickets.filter((t) => t.status === statusKey);
    },

    // Logic to update a ticket's status (mock change)
    moveTicket(ticketId, newStatus) {
      const index = this.tickets.findIndex((t) => t.id === ticketId);
      if (index !== -1) {
        this.tickets[index].status = newStatus;
        this.showToast(
          `Ticket status updated to ${
            this.statuses.find((s) => s.key === newStatus).name
          }.`,
          "info"
        );
      }
    },

    // Modal Handlers
    openModal(modalName) {
      this.modals[modalName] = true;
    },
    closeModal(modalName) {
      this.modals[modalName] = false;
    },

    // Mock logic to add a new ticket
    addTicket() {
      if (!this.newTicket.title || !this.newTicket.description) return;

      const ticket = {
        id: Date.now(),
        title: this.newTicket.title,
        description: this.newTicket.description,
        priority: this.newTicket.priority,
        status: "open", // New tickets always start in 'open'
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      };

      this.tickets.unshift(ticket); // Add to the start of the list
      this.showToast("Ticket created successfully!", "success");

      // Reset and close
      this.newTicket = { title: "", description: "", priority: "Medium" };
      this.closeModal("createTicket");
    },
  },
};
</script>

<style scoped>
@import "./Dashboard.css";
</style>
