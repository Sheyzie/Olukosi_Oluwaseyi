# Workforce Management System (Backend Engineering Assessment - Node.js)

## Overview
This project implements part of a **Workforce Management System** for a growing company.  
The system manages employees, departments, and leave requests, designed with scalability, modularity, and maintainability in mind.

### Key Features
- RESTful API built with **Express.js**
- **MySQL** database with Sequelize ORM
- **RabbitMQ** for asynchronous message queue processing
- Clean architecture using **Repository** and **Service** patterns
- **Docker Compose** setup for MySQL, RabbitMQ, and Redis (optional caching)
- Comprehensive **testing** with Jest and Supertest
- Scalable and production-ready structure

---

## Architecture
```
src/
├─ app.js                 # Express app initialization
├─ server.js              # App entry point
├─ config/                # Environment and configuration files
├─ db/                    # Sequelize setup and migrations
├─ models/                # Sequelize models (Department, Employee, LeaveRequest)
├─ repositories/          # Database interaction layer
├─ services/              # Business logic layer
├─ controllers/           # Route handlers (thin controllers)
├─ routes/                # API routes
├─ queue/                 # RabbitMQ producer and consumer
├─ middleware/            # Response wrapper, error handling, etc.
├─ utils/                 # Helper utilities (retry strategies, etc.)
tests/                    # Unit and integration tests
```

**Design Patterns Used:**
- Repository Pattern  
- Service Layer Pattern  
- Strategy Pattern (for retry policies)  
- Response Wrapper Pattern  

---

## Prerequisites

Before you begin, ensure the following tools are installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [Docker](https://www.docker.com/) and Docker Compose
- [Git](https://git-scm.com/)
- (Optional) [Postman](https://www.postman.com/) for API testing

---

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/Sheyzie/Olukosi_Oluwaseyi.git

cd Olukosi_Oluwaseyi/workforce
```

### 2. Environment Configuration
Create a `.env` file in the project root with the following placeholders:

```
# Application
PORT=3000
NODE_ENV=development
CURRENT_HOST=localhost
CONTAINERISED=false

# Database
DB_URL=mysql://workforce_admin:secretPassword@db:3306/workforce_dev
DB_URL2=mysql://workforce_admin:secretPassword@localhost:3307/workforce_dev
MYSQL_ROOT_PASSWORD=secretPassword
DB_USER=workforce_admin
DB_PASS=secretPassword
DB_HOST=localhost
DB_NAME=workforce_dev
DB_PORT=3307

# RabbitMQ
RABBITMQ_URL=amqp://guest:guest@rabbitmq:5672
RABBITMQ_URL2=amqp://guest:guest@localhost:5673

# REdis
REDIS_URL=redis://redis:6379
REDIS_URL2=redis://localhost:6379
REDIS_PORT=6379
```

> Adjust credentials and connection strings as needed for your local or production environment.

---

### 3. Start Services (MySQL, RabbitMQ, Redis)
Start the Docker containers using Docker Compose:

```bash
docker compose up -d
```

This will start:
- **MySQL** on port `3307`
- **RabbitMQ** (management console on `http://localhost:15672`)
- **Redis** (optional caching layer on port `6379`)

---

### 4. Install Dependencies
```bash
npm install
```

---

### 5. Database Migrations
Run migrations to create required tables:

```bash
npm run migrate
```

---

### 6. Run the Application
Start the server in development mode:
```bash
npm run dev
```

Or in production mode:
```bash
npm start
```

---

### 7. Start the Queue Worker
Run the worker that processes leave requests:
```bash
node src/queue/worker.js
```

You can also run it in a separate Docker container or background process in production.

---

## API Endpoints

| Method | Endpoint | Description |
|---------|-----------|-------------|
| **POST** | `/departments` | Create a new department |
| **GET** | `/departments/:id/employees?page=x&limit=y` | List employees in a department (paginated) |
| **POST** | `/employees` | Create a new employee |
| **GET** | `/employees/:id` | Get employee with leave history |
| **POST** | `/leave-requests` | Create a leave request (published to queue) |
| **GET** | `/health` | Application health check |
| **GET** | `/queue-health` | RabbitMQ health check |


- Payload to Create Department

```json
{
    "name": "Auditing"
}
```

- Payload to Create Employee

```json
{
    "name": "Grace Wright",
    "email": "grace@mail.com",
    "departmentId": 7
}
```

- Payload to Create Leave Request

```json
{
    "employeeId": 4,
    "startDate": "2025-10-06",
    "endDate": "2025-11-02"
}
```
---

## Testing

### Run All Tests
```bash
npm test
```

### Test Types
- **Unit Tests:** Test isolated business logic (e.g., auto-approval rules)
- **Integration Tests:** Test full API flow with Supertest
- **Queue Tests:** Mock or real RabbitMQ integration tests

---

## Scalability Considerations

- **Database:** Indexed queries, pagination, connection pooling, optional read replicas  
- **Queue:** Multiple consumers, retry and DLQ strategies, idempotent processing  
- **API:** Input validation, rate limiting, and request caching  
- **Caching:** Optional Redis cache for frequent lookups (e.g., employee data)  
- **Observability:** Health checks, structured logs, and future metrics integration (Prometheus-compatible)

---

## Project Scripts

| Command | Description |
|----------|-------------|
| `npm run dev` | Start server with Nodemon |
| `npm start` | Start server in production |
| `npm run migrate` | Run database migrations |
| `npm test` | Run all Jest and Supertest tests |
| `node src/queue/worker.js` | Start queue worker manually |

---

## Deployment Notes
- The application can be containerized using Docker for production.
- RabbitMQ and MySQL should run as managed services or within a Kubernetes cluster for scalability.
- Environment variables must be securely managed using `.env`, AWS Secrets Manager, or similar.

---

## License
This project is licensed under the [MIT License](LICENSE).

---

## Author
**Olukosi Oluwaseyi**  
Backend Engineer — Workforce Management System
