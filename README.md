# Primetrade Backend Assignment - Scalable Task Management API

This project is a full-stack implementation of a secure, scalable task management system built with **FastAPI** (Backend) and **React** (Frontend).

## 🚀 Features

### Backend (FastAPI)
- **Authentication**: JWT-based auth with password hashing (bcrypt).
- **RBAC**: Role-Based Access Control (Admin vs. User).
  - Users can manage their own tasks.
  - Admins can view and manage all tasks in the system.
- **RESTful CRUD**: Complete Task management (Create, Read, Update, Delete).
- **Scalability**: Modular project structure, dependency injection, and Pydantic validation.
- **Auto-Documentation**: Swagger UI available at `/docs`.

### Frontend (React)
- **Modern UI**: Dark-themed, premium design with glassmorphism and smooth animations.
- **Auth Flow**: Integrated login and registration.
- **Dashboard**: Protected route with real-time task management.
- **Responsive**: Clean layout across different screen sizes.

---

## 🛠️ Tech Stack

- **Backend**: Python, FastAPI, SQLAlchemy, SQLite (Easy migration to Postgres), JWT.
- **Frontend**: React, Vite, Axios, Lucide Icons, Vanilla CSS.

---

## 📦 Getting Started

### 1. Backend Setup
1. Navigate to `backend/`.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   *The API will be live at http://localhost:8000*

### 2. Frontend Setup
1. Navigate to `frontend/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   *The UI will be live at http://localhost:5173*

---

## 📈 Scalability & Architecture Note

To scale this application for production (e.g., millions of users):

1. **Microservices**: Break the monolithic API into microservices (Auth Service, Task Service) communicating via RabbitMQ or Kafka.
2. **Database Scaling**: Move from SQLite to **PostgreSQL** with Read Replicas and connection pooling (SQLAlchemy handles this easily).
3. **Caching**: Implement **Redis** for session management and caching frequent database queries.
4. **Load Balancing**: Use Nginx or AWS ALB to distribute traffic across multiple API instances.
5. **Containerization**: Deploy using **Docker** and **Kubernetes** for auto-scaling and orchestration.
6. **Logging & Monitoring**: Use ELK stack (Elasticsearch, Logstash, Kibana) or Prometheus/Grafana for observability.

---

## 📄 License
MIT

Created by [Meraj] for Primetrade Assignment.
