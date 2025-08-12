<template>
  <div class="contact-form">
    <div class="card">
      <h2>Add New Contact</h2>
      
      <form @submit.prevent="saveContact">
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
          <router-link to="/" class="btn btn-secondary">Cancel</router-link>
          <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
            {{ isSubmitting ? 'Saving...' : 'Save Contact' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactForm',
  data() {
    return {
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
  methods: {
    saveContact() {
      this.isSubmitting = true
      
      // Create new contact with unique ID
      const newContact = {
        id: Date.now().toString(),
        ...this.form,
        createdAt: new Date().toISOString()
      }
      
      // Get existing contacts
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]')
      
      // Add new contact
      contacts.push(newContact)
      
      // Save to localStorage
      localStorage.setItem('contacts', JSON.stringify(contacts))
      
      // Navigate to contact detail
      this.$router.push(`/contact/${newContact.id}`)
    }
  }
}
</script>

<style scoped>
.contact-form {
  max-width: 600px;
  margin: 0 auto;
}

.contact-form h2 {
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
