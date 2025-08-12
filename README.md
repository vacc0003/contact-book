# Contact Book Application

A modern, responsive contact book web application built with Vue 3, Vue Router 4, and Vite. The application allows users to manage their contacts with full CRUD operations and stores all data in the browser's local storage.

## Features

- **Contact List View**: Display all contacts alphabetically by last name
- **Search Functionality**: Filter contacts by first and last name
- **Contact Details**: View complete contact information
- **Add New Contacts**: Create new contacts with comprehensive form
- **Edit Contacts**: Update existing contact information
- **Delete Contacts**: Remove contacts with confirmation
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Local Storage**: All data persists in the browser's local storage

## Contact Fields

Each contact can include:
- First Name (required)
- Last Name (required)
- Email (required)
- Phone (optional)
- Company (optional)
- Address (optional)
- Notes (optional)

## Technology Stack

- **Vue 3**: Progressive JavaScript framework
- **Vue Router 4**: Official router for Vue.js
- **Vite**: Fast build tool and development server
- **Local Storage**: Browser-based data persistence
- **CSS3**: Modern styling with gradients and animations

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone or download the project files
2. Navigate to the project directory:
   ```bash
   cd contact-book
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Application Structure

```
contact-book/
├── src/
│   ├── components/
│   │   ├── ContactList.vue      # Main contact list with search
│   │   ├── ContactDetail.vue    # Individual contact view
│   │   ├── ContactForm.vue      # Add new contact form
│   │   └── EditContact.vue      # Edit existing contact form
│   ├── App.vue                  # Main application component
│   └── main.js                  # Application entry point
├── index.html                   # HTML entry point
├── package.json                 # Project dependencies
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## Usage

### Viewing Contacts
- The main page displays all contacts in a grid layout
- Contacts are automatically sorted alphabetically by last name
- Use the search box to filter contacts by name

### Adding a New Contact
1. Click the "Add New Contact" button
2. Fill in the required fields (First Name, Last Name, Email)
3. Optionally add additional information
4. Click "Save Contact" to create the contact
5. You'll be redirected to the contact's detail view

### Viewing Contact Details
- Click on any contact card to view full details
- The detail view shows all contact information
- Use the "Edit" button to modify the contact
- Use the "Delete" button to remove the contact

### Editing a Contact
1. Navigate to the contact's detail view
2. Click the "Edit" button
3. Modify the desired fields
4. Click "Update Contact" to save changes
5. You'll be redirected back to the contact's detail view

### Deleting a Contact
1. Navigate to the contact's detail view
2. Click the "Delete" button
3. Confirm the deletion in the popup dialog
4. You'll be redirected to the main contact list

## Data Persistence

All contact data is stored in the browser's local storage, which means:
- Data persists between browser sessions
- Data is specific to each browser/device
- No server or database required
- Data can be cleared by clearing browser data

## Browser Compatibility

The application is compatible with all modern browsers that support:
- ES6+ JavaScript features
- Local Storage API
- CSS Grid and Flexbox
- CSS Custom Properties

## Contributing

This is a learning project demonstrating Vue 3 concepts. Feel free to use it as a starting point for your own applications or to learn Vue.js development.

## License

This project is open source and available under the MIT License.
