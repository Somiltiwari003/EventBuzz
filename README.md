# 🎉 EventBuzz

<div align="center">

### A Full Stack Event Booking Platform

Book, explore, and manage events with a modern and responsive web application.

</div>

---

## 📖 Overview

**EventBuzz** is a full-stack event booking platform where users can discover events, reserve seats, and manage their bookings through an intuitive interface.

The application provides secure authentication, event management, booking functionality, and a responsive design for desktop and mobile users.

This project was built to demonstrate modern full-stack web development using the MERN Stack.

---

# ✨ Features

- 👤 User Registration & Login
- 🔐 Secure Authentication
- 🎫 Browse Available Events
- 📅 Event Details Page
- ✅ Book Event Tickets
- 👥 User Dashboard
- ❤️ Responsive UI
- ⚡ Fast Performance
- ☁ MongoDB Database Integration
- 📱 Mobile Friendly Design

---

# 🛠 Tech Stack

### Frontend

- React.js
- Tailwind CSS
- React Router
- Axios

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

### Authentication

- JWT Authentication

---

# 📂 Project Structure

```
EventBuzz
│
├── client
│   ├── public
│   ├── src
│   └── package.json
│
├── server
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── config
│   ├── .env
│   └── package.json
│
└── README.md
```

---

# 🚀 Getting Started

## Prerequisites

Before running this project, install:

- Node.js (v18 or later)
- npm
- Git
- MongoDB Atlas Account
- Google Account (for Gmail App Password if email functionality is enabled)

---

# 📥 Clone the Repository

```bash
git clone https://github.com/Somiltiwari003/EventBuzz.git
```

Move into the project folder.

```bash
cd EventBuzz
```

---

# 📦 Install Dependencies

## Backend

```bash
cd server
npm install
```

## Frontend

Open another terminal.

```bash
cd client
npm install
```

---

# ☁ Setting up MongoDB Atlas

## Step 1

Visit

https://www.mongodb.com/cloud/atlas/register

Create a free MongoDB Atlas account.

---

## Step 2

Create a New Project.

---

## Step 3

Create a Free Cluster.

Choose:

- Shared Cluster (Free)
- Any Cloud Provider
- Any Region

Click **Create Cluster**.

---

## Step 4

Create Database User

Go to

Database Access

Click

**Add New Database User**

Create

Username

Example

```
eventbuzz
```

Password

```
Create your own strong password
```

Remember these credentials.

---

## Step 5

Allow Network Access

Go to

Network Access

Click

**Add IP Address**

Choose

```
Allow Access From Anywhere

0.0.0.0/0
```

Save.

---

## Step 6

Get Connection String

Open

Clusters

Click

**Connect**

Choose

**Drivers**

Copy the connection string.

Example

```
mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxxx.mongodb.net/EventBuzz?retryWrites=true&w=majority
```

Replace

```
USERNAME
```

and

```
PASSWORD
```

with your own database username and password.

---

# 🔑 Environment Variables

Inside the **server** folder create a file named

```
.env
```

Example:

```env
PORT=5000

MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/EventBuzz?retryWrites=true&w=majority

JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_google_app_password
```

---

# 📧 Setting up Google App Password

If your project sends emails (booking confirmations, OTPs, etc.), you need a Google App Password.

## Step 1

Sign into your Google Account.

https://myaccount.google.com/

---

## Step 2

Enable

### 2-Step Verification

Security

↓

2-Step Verification

Complete the setup.

---

## Step 3

After enabling 2-Step Verification,

Go to

Security

↓

App Passwords

---

## Step 4

Create App Password

Choose

```
App

Mail
```

Choose Device

```
Other (Custom Name)
```

Example

```
EventBuzz
```

Click

Generate.

Google will generate a 16-character password.

Example

```
abcd efgh ijkl mnop
```

Copy it.

Do **NOT** use your normal Gmail password.

---

## Step 5

Add it to your `.env`

```env
EMAIL_USER=yourgmail@gmail.com

EMAIL_PASS=your_generated_app_password
```

---

# ▶ Running the Backend

Inside the server folder

```bash
npm start
```

or

```bash
npm run dev
```

depending on your project configuration.

Backend runs on

```
http://localhost:5000
```

---

# ▶ Running the Frontend

Inside the client folder

```bash
npm start
```

or

```bash
npm run dev
```

depending on your project configuration.

Frontend runs on

```
http://localhost:3000
```

or

```
http://localhost:5173
```

if using Vite.

---

# 🌐 Application Workflow

1. Register a new account.
2. Login securely.
3. Browse available events.
4. View event details.
5. Book tickets.
6. Manage bookings from your dashboard.
7. Receive email notifications (if configured).

---

# 📷 Screenshots

You can add screenshots here.

Example:

```
screenshots/

Home.png

Login.png

Dashboard.png

Booking.png

Admin.png
```

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository.

2. Create a new branch.

```bash
git checkout -b feature-name
```

3. Commit changes.

```bash
git commit -m "Added new feature"
```

4. Push changes.

```bash
git push origin feature-name
```

5. Create a Pull Request.

---

# 🐞 Common Issues

## MongoDB Connection Error

Check:

- MongoDB Atlas Cluster is running.
- Database User is correct.
- Password is correct.
- Network Access includes your IP or 0.0.0.0/0.
- `MONGO_URI` is correctly added in `.env`.

---

## Gmail Authentication Failed

- Enable 2-Step Verification.
- Use Google App Password.
- Never use your normal Gmail password.

---

## Port Already in Use

Change the port inside

```
.env
```

Example

```env
PORT=5000
```

---

## Missing node_modules

Run

```bash
npm install
```

inside both

```
client
```

and

```
server
```

---

# 👨‍💻 Author

**Somil Tiwari**

GitHub

https://github.com/Somiltiwari003

---

# ⭐ Support

If you found this project helpful,

⭐ Star the repository.

It helps others discover the project and supports future development.

---

## 📄 License

This project is licensed under the MIT License.

Feel free to use, modify, and learn from this project.
