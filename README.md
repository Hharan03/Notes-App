# 📝 Notes App

A full-stack Notes Management application that allows users to create, view, search, edit, and delete personal notes. The application also supports image uploads and voice notes, with user authentication and MongoDB data storage.

## 🚀 Project Overview

This project was built to practice and demonstrate full-stack web development concepts such as:

- User registration and login
- Authentication using JWT
- Password hashing
- CRUD operations for notes
- MongoDB database integration
- Search and sorting
- Image upload
- Voice note recording
- Edit and delete functionality
- User-specific notes
- MongoDB data management using MongoDB Compass

---

## ✨ Main Features

| Feature | Description |
|---|---|
| 🔐 User Registration | New users can create a Notes App account. |
| 🔑 User Login | Registered users can securely log in. |
| 📝 Create Notes | Users can create notes with a title and content. |
| ✏️ Edit Notes | Existing notes can be updated. |
| 🗑️ Delete Notes | Users can remove notes they no longer need. |
| 🔎 Search Notes | Users can search their notes using keywords. |
| ↕️ Sort Notes | Notes can be sorted, such as newest first. |
| 🖼️ Image Upload | An image can be attached to a note. |
| 🎙️ Voice Notes | Users can record a voice note from the application. |
| 👤 User Data | User accounts are stored in MongoDB. |
| 🗄️ Notes Data | Notes are stored in MongoDB and linked to users. |

---

# 📸 Application Screenshots

## 1. User Registration

![User Registration](screenshots/01-register-page.png)

### What this screenshot shows

This is the **registration page** of the Notes App.

A new user can enter:

- Name
- Email address
- Password

The **Register** button submits the information and creates a user account.

There is also a **Login** link for users who already have an account.

### Why this screen is important

This screen demonstrates the application's **user authentication entry point**. Each user can create an account before accessing their private notes.

---

## 2. User Login

![User Login](screenshots/02-login-page.png)

### What this screenshot shows

This is the **login page**.

The user enters:

- Email
- Password

After clicking **Login**, the application authenticates the user and provides access to the Notes App.

### Why this screen is important

The login system ensures that users can access their own notes after authentication instead of showing notes from other users.

---

## 3. Edit Existing Note

![Edit Note](screenshots/03-edit-note.png)

### What this screenshot shows

This screen demonstrates the **edit/update functionality**.

An existing note is loaded into the form, where the user can:

- Change the note title
- Update the note content
- Record a voice note
- Select/upload an image
- Save the changes using **Update Note**
- Cancel the editing operation

### Why this screen is important

It demonstrates the **Update operation in CRUD** and shows that notes can be modified after they have been created.

---

## 4. Add a New Note

![Add Note](screenshots/04-add-note.png)

### What this screenshot shows

This is the form used to create a new note.

The user can enter:

- Note title
- Note content
- Voice note
- Image attachment

The **Add Note** button saves the new note.

### Why this screen is important

This demonstrates the **Create operation in CRUD** and shows how different types of content can be associated with a note.

---

## 5. Notes Dashboard

![Notes Dashboard](screenshots/05-notes-dashboard.png)

### What this screenshot shows

This is the main Notes App dashboard after login.

The dashboard displays multiple saved notes. Each note contains information such as:

- Title
- Note content
- Created date/time
- Attached image, when available
- Edit button
- Delete button

The screen also displays the total number of notes.

### Why this screen is important

This is the main area where users manage their notes. It demonstrates the **Read operation in CRUD** because saved notes are retrieved from the backend and displayed in the application.

---

## 6. Search Notes

![Search Notes](screenshots/06-search-note.png)

### What this screenshot shows

The user has entered **"REST"** in the search field.

The application filters the available notes and displays only the matching note.

The **Total Notes** count also changes according to the search result.

### Why this screen is important

This demonstrates the application's **search and filtering functionality**, making it easier for users to find a specific note when many notes are stored.

---

# 🗄️ MongoDB Database Screenshots

The following screenshots show the actual data stored in MongoDB using **MongoDB Compass**.

This helps demonstrate that the application is connected to a real database rather than only displaying temporary frontend data.

---

## 7. MongoDB Notes Collection

![MongoDB Notes Collection](screenshots/07-mongodb-notes-collection.png)

### What this screenshot shows

This screenshot shows the `notes-app` database and its `notes` collection inside MongoDB Compass.

The collection contains documents with fields such as:

- `_id` — unique MongoDB document ID
- `userId` — identifies the user who owns the note
- `title` — note title
- `content` — note content
- `imageUrl` — uploaded image information

Multiple note documents are visible in the collection.

### Why this screen is important

This provides database-level evidence that notes created through the application are actually stored in MongoDB.

The `userId` relationship also allows the application to associate notes with the correct user.

---

## 8. MongoDB Users Collection

![MongoDB Users Collection](screenshots/08-mongodb-users-collection.png)

### What this screenshot shows

This screenshot shows the `users` collection inside MongoDB Compass.

The user document contains fields such as:

- `_id` — unique user ID
- `name` — registered user's name
- `email` — registered user's email
- `password` — stored password hash
- `createdAt` — account creation timestamp
- `updatedAt` — last update timestamp

The password shown in the database is stored as a **hash**, rather than as plain text.

### Why this screen is important

This demonstrates how registered user information is persisted in MongoDB and shows the use of password hashing as part of the authentication system.

---

# 🔄 Application Flow

```text
User
  │
  ├── Register
  │      ↓
  │   MongoDB Users Collection
  │
  └── Login
         ↓
      Authentication
         ↓
      Notes Dashboard
         │
         ├── Create Note ──────┐
         ├── Read Notes        │
         ├── Search Notes      │
         ├── Edit Note         │
         └── Delete Note       │
                ↓              │
             Backend API       │
                ↓              │
             MongoDB Notes Collection
```

---

# 🛠️ Technologies Used

- **Frontend:** React.js, JavaScript, HTML, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT
- **Password Security:** Password hashing
- **Database Tool:** MongoDB Compass
- **API Communication:** REST API
- **File Handling:** Image upload
- **Browser API:** Voice recording

---

# 📚 What I Learned

Through this project, I practiced:

1. Building a frontend application with React.
2. Creating REST APIs using Node.js and Express.js.
3. Connecting a frontend application with a backend API.
4. Performing MongoDB CRUD operations.
5. Implementing user registration and login.
6. Working with JWT authentication.
7. Storing passwords securely using hashing.
8. Creating user-specific data relationships.
9. Implementing search and sorting functionality.
10. Handling image uploads.
11. Working with browser-based voice recording.
12. Testing and viewing MongoDB data using MongoDB Compass.

---

# 🎯 Project Purpose

The main purpose of this project was to build a practical full-stack application while learning how a frontend, backend API, authentication system, and database work together.

The project helped me understand the complete flow:

**React Frontend → REST API → Node.js/Express Backend → MongoDB**

---

## ⚠️ Before Making the Repository Public

Some screenshots contain a real-looking email address. If this repository is public, consider replacing it with a demo account or redacting personal information before uploading the screenshots.

---

## 👨‍💻 Project

**Notes App — Full-Stack Notes Management Application**

Built as a learning/project application to practice modern full-stack development concepts.
