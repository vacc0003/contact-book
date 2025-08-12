<template>
  <div class="contact-detail">
    <div v-if="contact" class="card">
      <div class="contact-header">
        <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>
        <div class="actions">
          <router-link :to="`/edit/${contact.id}`" class="btn btn-secondary">Edit</router-link>
          <button @click="showDeleteModal" class="btn btn-danger">Delete</button>
        </div>
      </div>

      <div class="contact-info">
        <div class="info-group">
          <label>Email:</label>
          <p>{{ contact.email }}</p>
        </div>

        <div v-if="contact.phone" class="info-group">
          <label>Phone:</label>
          <p>{{ contact.phone }}</p>
        </div>

        <div v-if="contact.address" class="info-group">
          <label>Address:</label>
          <p>{{ contact.address }}</p>
        </div>

        <div v-if="contact.company" class="info-group">
          <label>Company:</label>
          <p>{{ contact.company }}</p>
        </div>

        <div v-if="contact.notes" class="info-group">
          <label>Notes:</label>
          <p>{{ contact.notes }}</p>
        </div>
      </div>

      <div class="back-action">
        <router-link to="/" class="btn btn-secondary">← Back to Contacts</router-link>
      </div>
    </div>

    <div v-else class="empty-state">
      <h2>Contact not found</h2>
      <p>The contact you're looking for doesn't exist.</p>
      <router-link to="/" class="btn btn-primary">Back to Contacts</router-link>
    </div>

    <!-- Delete Confirmation Modal -->
    <DeleteModal
      :is-visible="showModal"
      :contact-name="contact ? `${contact.firstName} ${contact.lastName}` : ''"
      @close="hideDeleteModal"
      @confirm="deleteContact"
    />
  </div>
</template>

<script>
import DeleteModal from './DeleteModal.vue'

export default {
  name: 'ContactDetail',
  components: {
    DeleteModal
  },
  data() {
    return {
      contact: null,
      showModal: false
    }
  },
  mounted() {
    this.loadContact()
  },
  methods: {
    loadContact() {
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]')
      this.contact = contacts.find(c => c.id === this.$route.params.id)
    },
    showDeleteModal() {
      this.showModal = true
    },
    hideDeleteModal() {
      this.showModal = false
    },
    deleteContact() {
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]')
      const updatedContacts = contacts.filter(c => c.id !== this.contact.id)
      localStorage.setItem('contacts', JSON.stringify(updatedContacts))
      this.showModal = false
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.contact-detail {
  max-width: 800px;
  margin: 0 auto;
}

.contact-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e2e8f0;
}

.contact-header h2 {
  color: #2d3748;
  font-size: 2rem;
  font-weight: 600;
}

.contact-info {
  margin-bottom: 2rem;
}

.info-group {
  margin-bottom: 1.5rem;
}

.info-group label {
  display: block;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-group p {
  color: #2d3748;
  font-size: 1.1rem;
  line-height: 1.6;
}

.back-action {
  text-align: center;
  margin-top: 2rem;
}

@media (max-width: 768px) {
  .contact-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
  
  .contact-header .actions {
    justify-content: center;
  }
}
</style>
