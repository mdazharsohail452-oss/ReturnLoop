# ReturnLoop – Return & Refund Management System

A full-stack return and refund management application built with **Java 21, Spring Boot 3, React, and PostgreSQL**. ReturnLoop streamlines product returns through customer self-service workflows and administrator-controlled return and refund processing.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3-brightgreen)
![React](https://img.shields.io/badge/React-18-61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1)
![Spring Security](https://img.shields.io/badge/Spring%20Security-Enabled-green)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## Overview

ReturnLoop provides a structured workflow for managing product returns and refunds.

Customers can create orders, submit return requests, and track their return and refund statuses. Administrators can review requests, approve or reject returns, confirm returned items, and process simulated refunds.

The application uses a layered backend architecture, session-based authentication, role-based authorization, and RESTful APIs to maintain separation of concerns and secure access to resources.

## Key Features

### Customer Features
- User registration and login.
- Secure session-based authentication.
- Create and view personal orders.
- Submit product return requests.
- Track return request statuses.
- View refund details and transaction references.

### Administrator Features
- View all customer return requests.
- Approve or reject return requests.
- Mark returned items as received.
- Process simulated refunds.
- View administrative audit history.

### Backend Features
- RESTful API development.
- Layered architecture: Controller, Service, Repository.
- Role-based access control using Spring Security.
- BCrypt password hashing.
- Request validation and exception handling.
- Order ownership verification.
- Return quantity validation.
- Duplicate refund prevention.
- Audit logging for administrative actions.
- DTO-based API request and response handling.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Backend | Java 21, Spring Boot 3 |
| Frontend | React, JavaScript, Vite |
| Styling | Tailwind CSS |
| Security | Spring Security, BCrypt, HTTP Sessions |
| Database | PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| API Communication | REST APIs, Axios |
| Routing | React Router |
| Build Tool | Maven |
| API Testing | Postman |
| Version Control | Git, GitHub |

---

## System Architecture

ReturnLoop follows a layered architecture to separate API handling, business logic, and database operations.

```text
                 React Frontend
                       |
                       | HTTP / REST APIs
                       |
                 Spring Security
                       |
                  Controllers
                       |
                    Services
                       |
                  Repositories
                       |
                   PostgreSQL
```

### Architecture Responsibilities

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and responses |
| Service | Implements business logic and validations |
| Repository | Performs database operations |
| Entity | Represents database tables |
| DTO | Defines API request and response structures |
| Security | Handles authentication and authorization |

---

## Application Workflow

The return lifecycle follows these states:

```text
RETURN_REQUESTED
       |
       v
   APPROVED
       |
       v
  ITEM_RECEIVED
       |
       v
 REFUND_PROCESSED
       |
       v
   COMPLETED
```

A return request can also be rejected:

```text
RETURN_REQUESTED
       |
       v
    REJECTED
```

### Workflow Explanation

1. A customer registers and logs in.
2. The customer creates an order.
3. The customer submits a return request for an order item.
4. The administrator reviews the request.
5. The administrator approves or rejects the request.
6. If approved, the returned item is marked as received.
7. The administrator processes a simulated refund.
8. The customer can view the refund details.

---

## REST API Endpoints

The application implements 15 REST API endpoints across five functional modules.

### 1. Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new customer |
| POST | `/auth/login` | Authenticate a user |
| POST | `/auth/logout` | Terminate the authenticated session |

### 2. Order APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/orders` | Create an order |
| GET | `/orders/my` | Retrieve the current user's orders |
| GET | `/orders/{id}` | Retrieve a specific order |

### 3. Customer Return APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/returns` | Submit a return request |
| GET | `/returns/my` | Retrieve personal return requests |

### 4. Administrator Return APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/returns/admin/all` | Retrieve all return requests |
| PUT | `/returns/admin/{id}/approve` | Approve a return |
| PUT | `/returns/admin/{id}/reject` | Reject a return |
| PUT | `/returns/admin/{id}/received` | Mark an item as received |
| POST | `/returns/admin/{id}/refund` | Process a simulated refund |
| GET | `/returns/admin/{id}/audit` | Retrieve audit history |

### 5. Refund APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/refunds/my` | Retrieve personal refund records |

---

## Security Implementation

ReturnLoop uses Spring Security with session-based authentication.

### Authentication
- User credentials are authenticated using Spring Security's AuthenticationManager.
- Passwords are hashed using BCryptPasswordEncoder.
- Authenticated users are maintained through HTTP sessions.
- The browser uses the JSESSIONID cookie for subsequent requests.

### Authorization
- CUSTOMER and ADMIN roles are supported.
- Customer-specific endpoints restrict access to the authenticated user's resources.
- Administrator endpoints are protected through role-based authorization.
- Customers cannot access administrator operations.

### Data Validation
- Required fields are validated using Jakarta Bean Validation.
- Return quantities must be positive.
- Return requests must reference valid order items belonging to the authenticated customer.
- Duplicate refund processing is rejected.

---

## Refund Processing

Refund processing is simulated within the application.

The refund amount is calculated using:

```text
Refund Amount = Unit Price × Return Quantity
```

The application uses Java's `BigDecimal` for monetary calculations and generates a unique simulated transaction reference.

**Note:** ReturnLoop does not currently integrate with an external payment gateway or transfer real money.

---

## Testing and Validation

The application was manually tested using Postman across the main business workflow, authorization, and input validation.

| Test Scenario | Expected HTTP Status |
|---|---|
| Complete return-to-refund workflow | Successful responses |
| Customer attempts administrator access | 403 Forbidden |
| Customer accesses another user's order | 404 Not Found |
| Duplicate refund request | 409 Conflict |
| Return quantity is zero | 400 Bad Request |
| Required order item ID is missing | 400 Bad Request |
| Invalid return reason | 400 Bad Request |

These tests helped verify access restrictions, business rules, and error handling.

---

## Getting Started

Follow these instructions to run ReturnLoop locally.

### Prerequisites

Install the following:

- Java 21 or later
- Node.js and npm
- PostgreSQL
- Git
- IntelliJ IDEA or another Java IDE

### 1. Clone the Repository

```bash
git clone https://github.com/mdazharsohail452-oss/ReturnLoop.git
cd ReturnLoop
```

### 2. Configure PostgreSQL

Create a database:

```sql
CREATE DATABASE returnloop;
```

Configure your backend database environment variables:

```text
DB_URL=jdbc:postgresql://localhost:5432/returnloop
DB_USERNAME=your_postgres_username
DB_PASSWORD=your_postgres_password
```

Ensure your `application.properties` reads these environment variables:

```properties
spring.datasource.url=${DB_URL:jdbc:postgresql://localhost:5432/returnloop}
spring.datasource.username=${DB_USERNAME:postgres}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=validate
```

Make sure the required database tables exist before starting the backend, since Hibernate is configured to validate the schema rather than create it.

### 3. Run the Backend

Open a terminal:

```bash
cd Returnloop
```

Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open another terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Ensure the frontend API configuration points to the running backend.

---

## Project Structure

```text
ReturnLoop/
│
├── Returnloop/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/ReturnLoop/Returnloop/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── entity/
│   │   │   │       ├── enums/
│   │   │   │       ├── repository/
│   │   │   │       ├── security/
│   │   │   │       └── service/
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   │
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

*Note: Adjust the illustrative folder names above to match the actual repository structure.*

---

## Future Enhancements

- Integrate a real payment gateway for refund processing.
- Add email notifications for return status updates.
- Introduce automated backend and frontend testing.
- Add product image uploads and return evidence.
- Implement advanced reporting and analytics for administrators.
- Deploy the application with production-grade security and monitoring.

---

## What I Learned

Through ReturnLoop, I gained practical experience in:

- Designing and developing RESTful APIs using Spring Boot.
- Implementing session-based authentication and role-based authorization.
- Building a full-stack application with React and Spring Boot.
- Designing relational database entities and relationships.
- Implementing business rules and request validation.
- Handling HTTP status codes and API exceptions.
- Testing end-to-end application workflows using Postman.
- Organizing backend code using layered architecture.
