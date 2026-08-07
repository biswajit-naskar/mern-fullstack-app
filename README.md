MERN Full-Stack Application

🚀 Project Overview

A complete Full-Stack MERN application with real-time chat (WebSockets) and GraphQL API. This project demonstrates advanced full-stack development including authentication, real-time communication, and efficient data fetching.

📋 Features

Core Features

Full-Stack MERN application

JWT authentication with HTTP-only cookies

User dashboard with profile management

MongoDB database integration

Role-based access control (User/Admin)

Real-Time Chat (WebSockets)

Real-time messaging with Socket.io

Multiple user chat rooms

Typing indicators

Message history

Online/offline user status

GraphQL API

GraphQL queries and mutations

Apollo Server integration

Efficient data fetching

Schema with relationships

Query optimization

🛠️ Technologies Used

Backend

Node.js - JavaScript runtime

Express.js - Web framework

MongoDB - NoSQL database

Mongoose - ODM for MongoDB

JWT - JSON Web Tokens

Socket.io - Real-time communication

GraphQL - Query language

Apollo Server - GraphQL server

Frontend

React.js - UI library

Socket.io-client - Real-time client

Axios - HTTP client

React Router - Navigation

CSS3 - Custom styling

📂 Project Structure

mern-fullstack-app/
│
├── task1-fullstack-app/            # Full-Stack MERN
│   ├── backend/                    # Express API (port 5002)
│   │   ├── models/                 # Database models
│   │   ├── routes/                 # API routes
│   │   ├── controllers/            # Business logic
│   │   ├── middleware/             # Custom middleware
│   │   ├── server.js               # Entry point
│   │   ├── .env                    # Environment variables
│   │   └── package.json            # Dependencies
│   └── frontend/                   # React App (port 3000)
│       ├── src/                    # React source files
│       ├── public/                 # Public assets
│       └── package.json            # Dependencies
│
├── task2-websockets/               # Real-Time Chat
│   ├── server.js                   # WebSocket Server (port 5003)
│   ├── client/                     # React Chat App (port 3001)
│   │   ├── src/                    # React source files
│   │   │   └── components/         # Chat components
│   │   │       └── Chat.js        # Main chat component
│   │   └── package.json            # Dependencies
│   └── package.json                # Server dependencies
│
├── task3-graphql/                  # GraphQL API
│   ├── server.js                   # GraphQL Server (port 5004)
│   └── package.json                # Dependencies
│
└── README.md                       # Project documentation

🚀 Getting Started

Prerequisites

Node.js (v14 or higher)

MongoDB (local or cloud)

npm or yarn package manager

Environment Variables

Create a .env file in the backend/ folder with:

PORT=5002
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development

Start All Servers

Start MongoDB

# Windows (Admin)
net start MongoDB

# Mac/Linux
sudo service mongod start

Start Full-Stack Backend (port 5002)

cd task1-fullstack-app/backend
npm install
npm run dev

Start WebSocket Server (port 5003)

cd task2-websockets
npm install
npm run dev

Start GraphQL Server (port 5004)

cd task3-graphql
npm install
npm run dev

Start React App (port 3000)

cd task1-fullstack-app/frontend
npm install
npm start

Start Chat App (port 3001)

cd task2-websockets/client
npm install
npm start

🔗 Endpoints

Service	URL	Port
Full-Stack REST API	http://localhost:5002	5002
WebSocket Server	http://localhost:5003	5003
GraphQL Playground	http://localhost:5004/graphql	5004
React App	http://localhost:3000	3000
Chat App	http://localhost:3001	3001

🔗 GraphQL API

Query Examples

Get All Users

graphql

query {
  users {
    id
    name
    email
    age
    isActive
    createdAt
  }
}

Get Active Users

graphql

query {
  activeUsers {
    id
    name
    email
  }
}

Mutation Examples

Create a User

graphql
mutation {
  createUser(input: {
    name: "John Doe",
    email: "john@example.com",
    age: 30
  }) {
    id
    name
    email
    age
  }
}

Update a User

graphql

mutation {
  updateUser(id: "user_id_here", input: {
    name: "Updated Name",
    age: 31
  }) {
    id
    name
    age
  }
}

Delete a User

graphql

mutation {
  deleteUser(id: "user_id_here")
}

💬 Real-Time Chat Features

Join Chat Room: Enter your username

Send Messages: Real-time messaging with Socket.io

Typing Indicators: See when others are typing

Message History: Previous messages loaded on join

Online Users: See who's online

📸 Screenshots

Dashboard

┌──────────────────────────────────────────────────┐
│  🌟 MERN Full-Stack App        Welcome, User!   │
│                                                  │
│  Dashboard                                       │
│  Welcome to your dashboard! You are logged in    │
│  as: user@example.com                            │
│  Role: user                                      │
│                                                  │
│  User Info                                       │
│  {                                               │
│    "id": "...",                                  │
│    "name": "John Doe",                           │
│    "email": "user@example.com",                  │
│    "role": "user"                                │
│  }                                               │
└──────────────────────────────────────────────────┘

Chat Interface

┌──────────────────────────────────────────────────┐
│  💬 Real-Time Chat                              │
│  Logged in as: User                             │
│  ┌──────────────────────────────────────────────┐│
│  │ User1: Hello everyone!                      ││
│  │ User2: Hi there!                            ││
│  │ You: How are you?                           ││
│  │ John is typing...                           ││
│  └──────────────────────────────────────────────┘│
│  [Type a message...]              [Send]        │
└──────────────────────────────────────────────────┘

🎯 Key Features Demonstrated

Feature	Description
MERN Stack	Full-stack application with MongoDB, Express, React, Node.js
JWT Authentication	Secure authentication with HTTP-only cookies
WebSockets	Real-time communication with Socket.io
GraphQL	Efficient data fetching with Apollo Server
Role-Based Access	User/Admin authorization
Real-Time Chat	Instant messaging with typing indicators

🧪 Testing

Testing REST API (Postman/Thunder Client)

Signup: POST /api/auth/signup

Login: POST /api/auth/login

Get Users: GET /api/users (authenticated)

Testing GraphQL

Open: http://localhost:5004/graphql

Run queries and mutations from examples above

Testing Chat

Open: http://localhost:3001

Enter username and join chat

Open another browser window with different username

Send messages between windows

📦 Deployment

Backend Deployment

# Add to package.json
"scripts": {
  "start": "node server.js"
}

# Set environment variables:
# PORT, JWT_SECRET, MONGODB_URI

Frontend Deployment

npm run build
# Upload build folder to Vercel/Netlify
