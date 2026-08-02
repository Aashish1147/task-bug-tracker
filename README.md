# Full-Stack Task & Bug Tracking SaaS 🚀

[![Spring Boot 3](https://img.shields.io/badge/Spring%20Boot-3.2.5-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.2-646CFF.svg)](https://vitejs.dev/)
[![Coverage](https://img.shields.io/badge/JUnit5%20%26%20JaCoCo-%3E80%25-success.svg)](https://jacoco.org/)
[![SonarQube](https://img.shields.io/badge/SonarQube-Ready-4E9BCD.svg)](https://www.sonarqube.org/)

An enterprise-grade, full-stack **Task & Bug Tracking SaaS platform** engineered with a monolithic **Spring Boot 3** REST API backend and a high-performance **React (Vite)** single-page application. Built with TDD compliance (JUnit 5 & Mockito), clean layered architecture, Jakarta Validation, and SLF4J auditing.

---

## 📸 Interface Screenshots

### 1. Interactive Kanban Board Dashboard
![Kanban Board Dashboard](docs/images/kanban_board.jpg)

### 2. Task & Bug Creation Modal
![Task Creation Modal](docs/images/create_task_modal.jpg)

---

## ✨ Features & Architecture

### Backend (Spring Boot 3)
- **Layered Monolithic Architecture**:
  - `Controller` → `Service` → `Repository` → `Entity`.
- **Core Entities & Rules**:
  - **User**: `id`, `username`, `email`, `role` (`ADMIN`, `DEVELOPER`, `QA`).
  - **Task**: `id`, `title`, `description`, `priority` (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), `status` (`TODO`, `IN_PROGRESS`, `DONE`), `assignedTo` (`User` relation), `createdDate`, `updatedDate`.
- **Global Exception Handling**:
  - Centralized `@ControllerAdvice` in `GlobalExceptionHandler.java` handling runtime exceptions and validation errors with standardized `ErrorResponseDto`.
- **Validation & Auditing**:
  - Jakarta Validation (`@NotNull`, `@Size`, `@Email`, `@NotBlank`).
  - SLF4J auditing logging all task state transitions, user assignments, and exceptions.
- **Testing & Quality**:
  - JUnit 5 & Mockito test suite achieving >80% test coverage verified with JaCoCo plugin.
  - SonarQube Maven scanner plugin pre-configured.

### Frontend (React + Vite)
- **Kanban Board**: 3 status columns (`To Do`, `In Progress`, `Done`) with real-time card transitions.
- **Priority Tags & Badges**: Color-coded badges for `LOW`, `MEDIUM`, `HIGH`, and `CRITICAL` bugs.
- **User Assignment**: Interactive dropdown to reassign tasks to team members instantly.
- **Analytics & Metrics**: Summary dashboard displaying total tasks, critical bugs, and team capacity.
- **Glassmorphic UI**: Custom CSS design system with dark mode aesthetics, smooth gradients, and micro-animations.

---

## 🛠️ API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Fetch all tasks (supports filtering by `status`, `priority`, `assigneeId`) |
| `POST` | `/api/tasks` | Create a new task/bug |
| `GET` | `/api/tasks/{id}` | Get task by ID |
| `PUT` | `/api/tasks/{id}` | Update task details |
| `PATCH` | `/api/tasks/{id}/status?status=...` | Transition task status |
| `PATCH` | `/api/tasks/{id}/assign?userId=...` | Reassign task to user |
| `DELETE` | `/api/tasks/{id}` | Delete task |
| `GET` | `/api/users` | List system users |
| `POST` | `/api/users` | Register a new user |

---

## 🧪 Running Tests & Quality Check

```bash
# Navigate to backend directory
cd backend

# Run JUnit 5 & Mockito test suite and generate JaCoCo coverage report
mvn clean verify
```

---

## 🚀 How to Run Locally

### 1. Start Spring Boot Backend (Port 8080)
```bash
cd backend
mvn spring-boot:run
```
- API Base URL: `http://localhost:8080/api`
- H2 Database Console: `http://localhost:8080/h2-console`

### 2. Start React Frontend (Port 5173)
```bash
cd frontend
npm install
npm run dev
```
- Access application at: `http://localhost:5173`

---

## 📦 Pushing to GitHub

To push this repository to GitHub, run the following commands in your terminal:

```bash
# 1. Initialize Git Repository (if not initialized)
git init

# 2. Stage files & Commit
git add .
git commit -m "feat: initial commit for Full-Stack Task & Bug Tracking SaaS"

# 3. Rename branch to main
git branch -M main

# 4. Add your GitHub Remote URL
git remote add origin https://github.com/YOUR_USERNAME/task-bug-tracker.git

# 5. Push to GitHub
git push -u origin main
```
