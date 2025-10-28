<script setup>
import { ref, onMounted } from "vue";
import { auth, db } from "./firebaseConfig";
import { ChevronLeft, Plus, Search, Loader } from "lucide-vue-next";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";

const tickets = ref([]);
const loading = ref(true);
const searchTerm = ref("");

const emit = defineEmits(["navigate"]);

const goBackToDashboard = () => {
  emit("navigate", "DashboardPage");
};

const fetchTickets = () => {
  // ⚠️ NOTE: orderBy is removed due to Canvas runtime constraints. Sorting is done in-memory.
  const ticketsCollectionRef = collection(
    db,
    "artifacts",
    "vue-ticket-app",
    "public",
    "data",
    "tickets"
  );

  // Simple query without ordering for stability
  const q = query(ticketsCollectionRef);

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const fetchedTickets = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Sort by timestamp (descending) in memory for stability
      tickets.value = fetchedTickets.sort(
        (a, b) => b.createdAt.toDate() - a.createdAt.toDate()
      );
      loading.value = false;
    },
    (error) => {
      console.error("Error fetching tickets:", error);
      loading.value = false;
    }
  );

  return unsubscribe;
};

onMounted(() => {
  // Ensure the user is authenticated before fetching, then fetch
  const unsubscribeAuth = auth.onAuthStateChanged((user) => {
    if (user) {
      fetchTickets();
    } else {
      // User logged out
      loading.value = false;
    }
  });
  return () => unsubscribeAuth();
});

const filteredTickets = computed(() => {
  if (!searchTerm.value) {
    return tickets.value;
  }
  const lowerSearchTerm = searchTerm.value.toLowerCase();
  return tickets.value.filter(
    (ticket) =>
      ticket.title.toLowerCase().includes(lowerSearchTerm) ||
      ticket.status.toLowerCase().includes(lowerSearchTerm) ||
      ticket.submitterId.toLowerCase().includes(lowerSearchTerm)
  );
});

// Mock function for opening a creation modal/view
const openCreateTicketModal = () => {
  // In a real app, this would show a modal or navigate to a creation form.
  alert("Placeholder: Open New Ticket Creation Form!");
};

import { computed } from "vue";
</script>

<template>
  <div class="ticket-management-layout">
    <header class="ticket-header">
      <button @click="goBackToDashboard" class="btn-back">
        <ChevronLeft :size="20" class="icon-mr" />
        Dashboard
      </button>
      <h1 class="header-title">Ticket Management (Vue)</h1>
      <button @click="openCreateTicketModal" class="btn-create-ticket">
        <Plus :size="20" class="icon-mr" />
        New Ticket
      </button>
    </header>

    <div class="ticket-controls">
      <div class="search-bar">
        <Search :size="20" class="search-icon" />
        <input
          type="text"
          v-model="searchTerm"
          placeholder="Search by title, status, or user ID..."
          class="search-input"
        />
      </div>
      <!-- Status Filter Placeholder -->
      <select class="status-filter">
        <option value="all">All Statuses</option>
        <option value="open">Open</option>
        <option value="in-progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>
    </div>

    <main class="ticket-list-container">
      <div v-if="loading" class="loading-state">
        <Loader :size="32" class="loader-spinner" />
        Loading Tickets...
      </div>

      <div v-else-if="filteredTickets.length === 0" class="empty-state">
        <p>No tickets found. Click "New Ticket" to create one!</p>
      </div>

      <div v-else class="ticket-list">
        <div class="ticket-list-header">
          <div class="col-id">ID</div>
          <div class="col-title">Title</div>
          <div class="col-status">Status</div>
          <div class="col-priority">Priority</div>
          <div class="col-date">Date</div>
        </div>

        <div
          v-for="ticket in filteredTickets"
          :key="ticket.id"
          class="ticket-item"
        >
          <div class="col-id">{{ ticket.id.substring(0, 5) }}...</div>
          <div class="col-title">{{ ticket.title || "No Title" }}</div>
          <div
            :class="[
              'col-status',
              'status-' + (ticket.status || 'open').toLowerCase(),
            ]"
          >
            {{ ticket.status || "Open" }}
          </div>
          <div
            :class="[
              'col-priority',
              'priority-' + (ticket.priority || 'medium').toLowerCase(),
            ]"
          >
            {{ ticket.priority || "Medium" }}
          </div>
          <div class="col-date">
            {{
              ticket.createdAt
                ? new Date(ticket.createdAt.toDate()).toLocaleDateString()
                : "N/A"
            }}
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
@import "./TicketManagementPage.css";
</style>
