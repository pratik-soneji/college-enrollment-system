# College Course Enrollment System

A RESTful API built using **NestJS**, **MongoDB (Mongoose)**, **JWT Authentication**, and **Swagger** for managing students, courses, and enrollments.

---

## Features

- Admin Authentication using JWT
- Student Registration
- Course Creation & Listing
- Student Enrollment into Courses
- Duplicate Enrollment Prevention
- Course Capacity Validation
- Request Validation using DTOs
- Swagger API Documentation
- MongoDB Integration with Mongoose

---

## Tech Stack

- NestJS
- TypeScript
- MongoDB
- Mongoose
- JWT
- Swagger
- Class Validator

---

## Installation

### Clone Repository

```bash
git clone <your-repository-url>

cd college-enrollment-system
```

### Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=mongodb://localhost:27017/collegedb

JWT_SECRET=mysecretkey
```

### MongoDB Atlas Example

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/collegedb

JWT_SECRET=mysecretkey
```

---

## Running the Application

### Development

```bash
npm run start:dev
```

### Production

```bash
npm run build

npm run start:prod
```

---

## API Documentation

Swagger Documentation:

```text
http://localhost:3000/docs
```

---

## Authentication

### Register Admin

```http
POST /auth/register
```

### Login

```http
POST /auth/login
```

Request:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Response:

```json
{
  "access_token": "jwt-token"
}
```

Use token in protected APIs:

```text
Authorization: Bearer <jwt-token>
```

---

## API Endpoints

### Auth

| Method | Endpoint       |
| ------ | -------------- |
| POST   | /auth/register |
| POST   | /auth/login    |

---

### Students

| Method | Endpoint  |
| ------ | --------- |
| POST   | /students |
| GET    | /students |

---

### Courses

| Method | Endpoint |
| ------ | -------- |
| POST   | /courses |
| GET    | /courses |

---

### Enrollments

| Method | Endpoint     |
| ------ | ------------ |
| POST   | /enrollments |

---

## Business Rules

### Duplicate Enrollment Prevention

A student cannot enroll in the same course more than once.

Example Response:

```json
{
  "message": "Student already enrolled"
}
```

---

### Course Capacity Validation

Enrollment fails when the course reaches maximum capacity.

Example Response:

```json
{
  "message": "Course Full"
}
```

---

## Validation

All request payloads are validated using DTOs and NestJS ValidationPipe.

Example:

```json
{
  "message": ["email must be an email"]
}
```

---

## Project Structure

```text
src
│
├── auth
│   ├── dto
│   ├── schemas
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
│
├── students
│   ├── dto
│   ├── schemas
│   ├── students.controller.ts
│   ├── students.service.ts
│   └── students.module.ts
│
├── courses
│   ├── dto
│   ├── schemas
│   ├── courses.controller.ts
│   ├── courses.service.ts
│   └── courses.module.ts
│
├── enrollments
│   ├── dto
│   ├── schemas
│   ├── enrollments.controller.ts
│   ├── enrollments.service.ts
│   └── enrollments.module.ts
│
├── app.module.ts
└── main.ts
```

---

## Assignment Requirements Covered

- ✅ Admin Authentication
- ✅ Student Management
- ✅ Course Management
- ✅ Enrollment Engine
- ✅ Duplicate Enrollment Validation
- ✅ Course Capacity Validation
- ✅ DTO Validation
- ✅ MongoDB Integration
- ✅ Swagger Documentation
- ✅ Modular NestJS Architecture

---

## Author

**Pratik**
