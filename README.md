# 📚 School Management System

A full-stack school management system built with:

- **Backend:** Node.js + Express + Prisma + PostgreSQL
- **Frontend:** React.js
- **Database:** PostgreSQL
- **Containerized with:** Docker & Docker Compose

---

## 🚀 Features

- Admin login
- User authentication (JWT)
- Manage students, classes, subjects, and more
- API-first backend with Prisma ORM
- Responsive frontend built with React
- Seed scripts to add initial data (admin account, subjects, etc.)

---

## 🧰 Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop/)
- [Docker Compose](https://docs.docker.com/compose/)

---

## 🛠️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/school-mangement-system.git
cd school-mangement-system
```

### 2. Start the App

This will spin up the **backend**, **frontend**, and **PostgreSQL database** containers.

```bash
docker-compose up --build
```

Wait a bit for everything to build and start. Prisma migrations will also be applied automatically.

---

## 🌱 Seed the Database

After all containers are running, you can manually seed the database with initial data like subjects and an admin user.

### Run the seed script:

```bash
docker exec -it school-mangement-system-backend-1 node scripts/createAdmin.js
docker exec -it school-mangement-system-backend-1 node scripts/subjects.js
```

> Replace `school-mangement-system-backend-1` with your actual backend container name if different (use `docker ps` to check it) ot the container id.

---

## 🔐 Default Admin Credentials

After seeding, use these credentials to log in:

```
Username: admin
Password: admin#2025!
```

---

## 🌍 App URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **PostgreSQL DB:** localhost:5432 (user: `postgres`, password: `cisco`, db: `sms`)

---

## 📁 Project Structure

```
school-management-system/
│
├── docker-compose.yml
├── .env (optional)
│
├── sms-backend/      ← Express + Prisma backend
│   ├── prisma/
│   ├── scripts/       ← Seed scripts (e.g., seed.js)
│   └── ...
│
├── sms-frontend/     ← React frontend
│   └── ...
```

---

## 🧪 Helpful Commands

| Task                       | Command                                                       |
| -------------------------- | ------------------------------------------------------------- |
| Build and start containers | `docker-compose up --build`                                   |
| Stop all containers        | `docker-compose down`                                         |
| View running containers    | `docker ps`                                                   |
| Run DB migration manually  | `docker exec -it backend_container npx prisma migrate deploy` |
| Run seed script            | `docker exec -it backend_container node scripts/seed.js`      |

---

## 🤝 Contributing

Feel free to fork and modify this project for your own learning or to contribute improvements!
