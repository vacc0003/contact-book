<template>
  <div class="contact-list">
    <div class="header-actions">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search contacts by name..."
        class="search-box"
      />
      <router-link to="/new" class="btn btn-primary">Add New Contact</router-link>
    </div>

    <div v-if="filteredContacts.length === 0 && contacts.length > 0" class="empty-state">
      <h2>No contacts found</h2>
      <p>Try adjusting your search terms</p>
    </div>

    <div v-else-if="contacts.length === 0" class="empty-state">
      <h2>No contacts yet</h2>
      <p>Add your first contact to get started!</p>
      <div class="empty-state-action">
        <router-link to="/new" class="btn btn-primary">Add Contact</router-link>
      </div>
    </div>

    <div v-else class="contact-grid">
      <div
        v-for="contact in filteredContacts"
        :key="contact.id"
        class="contact-card"
        @click="viewContact(contact.id)"
      >
        <div class="contact-name">{{ contact.firstName }} {{ contact.lastName }}</div>
        <div class="contact-email">{{ contact.email }}</div>
        <div v-if="contact.phone" class="contact-phone">{{ contact.phone }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactList',
  data() {
    return {
      contacts: [],
      searchQuery: ''
    }
  },
  computed: {
    filteredContacts() {
      if (!this.searchQuery) {
        return this.contacts
      }
      
      const query = this.searchQuery.toLowerCase()
      return this.contacts.filter(contact => 
        contact.firstName.toLowerCase().includes(query) ||
        contact.lastName.toLowerCase().includes(query)
      )
    }
  },
  mounted() {
    this.loadContacts()
  },
  methods: {
    loadContacts() {
      const stored = localStorage.getItem('contacts')
      if (stored) {
        this.contacts = JSON.parse(stored).sort((a, b) => 
          a.lastName.localeCompare(b.lastName)
        )
      }
    },
    viewContact(id) {
      this.$router.push(`/contact/${id}`)
    }
  }
}
</script>

<style scoped>
.contact-list {
  width: 100%;
}

.header-actions {
  display: flex;
  gap: 1rem;
  align-items: stretch;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.header-actions .search-box {
  flex: 1;
  min-width: 300px;
  margin-bottom: 0;
}

.header-actions .btn {
  white-space: nowrap;
  height: auto;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .header-actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .header-actions .search-box {
    min-width: auto;
  }
}
</style>
