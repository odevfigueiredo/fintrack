<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0EA5E9,100:1D4ED8&height=190&section=header&text=FinTrack&fontSize=48&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=Personal%20Finance%20Tracker%20for%20Web%20and%20Mobile&descAlignY=58&descSize=17" />

<div align="center">
  <p><a href="./README.md">🇧🇷 Leia em Português</a></p>

  <p><strong>Personal finance dashboard for web and mobile.</strong></p>

  <p>
  <img src="https://img.shields.io/badge/Status-Finance_Dashboard-0EA5E9?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Category-FinTech-1D4ED8?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Version-1.0.0-1E3A8A?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-181717?style=for-the-badge" />
  </p>
</div>

---

## 💸 About

**FinTrack** is a personal finance platform designed to help users manage income, expenses, categories, and financial goals with a clean and modern dashboard experience.

The project includes mobile and web interfaces powered by a REST API and a relational database.

<div align="center">
  <img src="screenshots/dashboard.png" width="92%" alt="FinTrack web dashboard" />
  <br>
  <sub>Web dashboard as the main visual entry point for the project.</sub>
</div>

---

## ✨ Features

- User authentication (JWT)
- Income and Expense tracking
- Transaction categories
- Monthly balance and summary
- Financial goals tracking
- Dashboard metrics and charts
- Recent transactions feed
- Filters by type, category, and date
- Bottom hotbar on mobile
- Offline persistence prepared with local SQLite
- Protected routes
- API data validation

---

## 🧱 Tech Stack

<div align="center">

<img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
<img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" />
<img src="https://img.shields.io/badge/NativeWind-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
<img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" />
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" />
<img src="https://img.shields.io/badge/Express.js-181717?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" />
<img src="https://img.shields.io/badge/MySQL-00758F?style=for-the-badge&logo=mysql&logoColor=white" />
<img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" />

</div>

---

## 📱 Screens

```txt
Mobile
├── Login
├── Register
├── Dashboard
├── Transactions
├── New Transaction
├── Categories
├── Goals
└── Profile

Web
├── Dashboard
├── Transactions
├── Categories
├── Goals
└── Settings
```

---

## 🗂️ Project Structure

```txt
fintrack/
├── apps/
│   ├── mobile/
│   ├── web/
│   └── api/
├── packages/
│   └── shared/
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

Follow the steps below to run the project locally.

### 1. Clone the repository and install dependencies
```bash
git clone https://github.com/odevfigueiredo/fintrack.git
cd fintrack
npm install
```

### 2. Configure Environment Variables
Copy the `.env.example` files to create the active environment files:
```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
cp apps/mobile/.env.example apps/mobile/.env
```
*(Note: Be sure to change the credentials in `apps/api/.env` if you run into Prisma permission errors during the next steps).*

### 3. Start the Database
Start the MySQL container using Docker Compose:
```bash
docker compose up -d
```

### 4. Setup Database Schema
Generate the Prisma Client, run migrations, and seed default categories and the test user:
```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

### 5. Run the Applications
Open separate terminals for each service and start them:
```bash
# Terminal 1 - Start the API Backend
npm run dev:api

# Terminal 2 - Start the Web Dashboard
npm run dev:web

# Terminal 3 - Start the Mobile App
npm run dev:mobile
```

---

## 🔐 Test User

A test user is automatically created when you run the database seed script:
```txt
email: user@fintrack.dev
password: 123456
```

---

## 📌 API Overview

```txt
POST   /auth/register
POST   /auth/login
GET    /auth/me

GET    /transactions
POST   /transactions
GET    /transactions/:id
PUT    /transactions/:id
DELETE /transactions/:id

GET    /categories
POST   /categories
PUT    /categories/:id
DELETE /categories/:id

GET    /goals
POST   /goals
PUT    /goals/:id
DELETE /goals/:id

GET    /dashboard/summary
```

---

## 🧭 Roadmap

- Bank account grouping
- Recurring transactions
- CSV/PDF export
- Budget limits
- Advanced charts
- Offline sync
- Push reminders

---

## 📸 Preview

### Web

<div align="center">
  <img src="screenshots/transacoes.png" width="92%" alt="Web transactions screen" />
  <br>
  <sub>Transactions with filters, summary, and detailed list.</sub>
</div>

<br>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/categorias.png" width="100%" alt="Web categories screen" />
      <br>
      <sub>Categories</sub>
    </td>
    <td width="50%" align="center">
      <img src="screenshots/metas.png" width="100%" alt="Web goals screen" />
      <br>
      <sub>Goals</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/configuracoes.png" width="100%" alt="Web settings screen" />
      <br>
      <sub>Settings</sub>
    </td>
    <td width="50%" align="center">
      <img src="screenshots/login.png" width="100%" alt="Web login screen" />
      <br>
      <sub>Login</sub>
    </td>
  </tr>
</table>

### Mobile

<table>
  <tr>
    <td width="25%" align="center">
      <img src="screenshots/mobile/dashboard.png" width="100%" alt="Mobile dashboard" />
      <br>
      <sub>Dashboard</sub>
    </td>
    <td width="25%" align="center">
      <img src="screenshots/mobile/transacoes.png" width="100%" alt="Mobile transactions" />
      <br>
      <sub>Transactions</sub>
    </td>
    <td width="25%" align="center">
      <img src="screenshots/mobile/nova-transacao.png" width="100%" alt="Mobile new transaction" />
      <br>
      <sub>New transaction</sub>
    </td>
    <td width="25%" align="center">
      <img src="screenshots/mobile/metas.png" width="100%" alt="Mobile goals" />
      <br>
      <sub>Goals</sub>
    </td>
  </tr>
</table>

<details>
  <summary>View complementary screens</summary>
  <br>
  <table>
    <tr>
      <td width="25%" align="center">
        <img src="screenshots/mobile/login.png" width="100%" alt="Mobile login" />
        <br>
        <sub>Login</sub>
      </td>
      <td width="25%" align="center">
        <img src="screenshots/mobile/registrar.png" width="100%" alt="Mobile register" />
        <br>
        <sub>Register</sub>
      </td>
      <td width="25%" align="center">
        <img src="screenshots/mobile/categorias.png" width="100%" alt="Mobile categories" />
        <br>
        <sub>Categories</sub>
      </td>
      <td width="25%" align="center">
        <img src="screenshots/mobile/configuracoes.png" width="100%" alt="Mobile settings" />
        <br>
        <sub>Settings</sub>
      </td>
    </tr>
  </table>

  <div align="center">
    <img src="screenshots/registrar.png" width="72%" alt="Web register screen" />
    <br>
    <sub>Web register</sub>
  </div>
</details>

---

<div align="center">

Developed by [Jonatha Figueiredo](https://github.com/odevfigueiredo)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1D4ED8,100:0EA5E9&height=120&section=footer" />

</div>
