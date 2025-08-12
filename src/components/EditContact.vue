<template>
  <div class="edit-contact">
    <div v-if="contact" class="card">
      <h2>Edit Contact</h2>
      
      <form @submit.prevent="updateContact">
        <div class="form-group">
          <label for="firstName">First Name *</label>
          <input
            id="firstName"
            v-model="form.firstName"
            type="text"
            required
            placeholder="Enter first name"
          />
        </div>

        <div class="form-group">
          <label for="lastName">Last Name *</label>
          <input
            id="lastName"
            v-model="form.lastName"
            type="text"
            required
            placeholder="Enter last name"
          />
        </div>

        <div class="form-group">
          <label for="email">Email *</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            placeholder="Enter email address"
          />
        </div>

        <div class="form-group">
          <label for="phone">Phone</label>
          <input
            id="phone"
            v-model="form.phone"
            type="tel"
            placeholder="Enter phone number"
          />
        </div>

        <div class="form-group">
          <label for="company">Company</label>
          <input
            id="company"
            v-model="form.company"
            type="text"
            placeholder="Enter company name"
          />
        </div>

        <div class="form-group">
          <label for="address">Address</label>
          <textarea
            id="address"
            v-model="form.address"
            rows="3"
            placeholder="Enter address"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="notes">Notes</label>
          <textarea
            id="notes"
            v-model="form.notes"
            rows="4"
            placeholder="Enter any additional notes"
          ></textarea>
        </div>

        <div class="form-actions">
          <router-link :to="`/contact/${contact.id}`" class="btn btn-secondary">Cancel</router-link>
          <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
            {{ isSubmitting ? 'Updating...' : 'Update Contact' }}
          </button>
        </div>
      </form>
    </div>

    <div v-else class="empty-state">
      <h2>Contact not found</h2>
      <p>The contact you're trying to edit doesn't exist.</p>
      <router-link to="/" class="btn btn-primary">Back to Contacts</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EditContact',
  data() {
    return {
      contact: null,
      isSubmitting: false,
      form: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        address: '',
        notes: ''
      }
    }
  },
  mounted() {
    this.loadContact()
  },
  methods: {
    loadContact() {
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]')
      this.contact = contacts.find(c => c.id === this.$route.params.id)
      
      if (this.contact) {
        // Pre-fill form with existing contact data
        this.form = {
          firstName: this.contact.firstName || '',
          lastName: this.contact.lastName || '',
          email: this.contact.email || '',
          phone: this.contact.phone || '',
          company: this.contact.company || '',
          address: this.contact.address || '',
          notes: this.contact.notes || ''
        }
      }
    },
    updateContact() {
      this.isSubmitting = true
      
      // Get existing contacts
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]')
      
      // Find and update the contact
      const contactIndex = contacts.findIndex(c => c.id === this.contact.id)
      
      if (contactIndex !== -1) {
        // Update contact with new data
        contacts[contactIndex] = {
          ...this.contact,
          ...this.form,
          updatedAt: new Date().toISOString()
        }
        
        // Save to localStorage
        localStorage.setItem('contacts', JSON.stringify(contacts))
        
        // Navigate to contact detail
        this.$router.push(`/contact/${this.contact.id}`)
      }
    }
  }
}
</script>

<style scoped>
.edit-contact {
  max-width: 600px;
  margin: 0 auto;
}

.edit-contact h2 {
  color: #2d3748;
  margin-bottom: 2rem;
  text-align: center;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
}

.form-actions .btn {
  min-width: 120px;
}

@media (max-width: 768px) {
  .form-actions {
    flex-direction: column;
  }
  
  .form-actions .btn {
    min-width: auto;
  }
}
</style>
