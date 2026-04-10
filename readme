# Finance Data Processing and Access Control Backend

## Overview

This project is a backend system designed for a finance dashboard that manages financial records with role based access control. The system demonstrates structured backend architecture, clear separation of concerns, and reliable data handling.

It supports user management, financial record operations, dashboard analytics, and secure access control using JWT authentication.

## Tech Stack

Node.js
Express.js
TypeScript
MongoDB
Mongoose
JWT Authentication
Zod for validation

## Project Structure

The project follows a layered architecture:

src/
models/
routes/
controllers/
services/
middleware/
validators/
seed/

This structure ensures maintainability, scalability, and clarity.

## Setup Instructions

1. Clone the repository

2. Install dependencies

npm install

3. Create a .env file in the root directory

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

4. Run the server

npm run dev

## Initial Setup for Testing

To test all features, an admin user is required.

Run the following command to create a default admin user:

npm run seed:admin

Credentials:

email: [admin@test.com](mailto:admin@test.com)
password: 123456

If the admin already exists, the script will not create a duplicate.

## Authentication

All protected routes require a JWT token.

Header format:

Authorization: Bearer <token>

## User Roles and Access Control

The system implements three roles:

Admin
Full access to users, records, and dashboard analytics

Analyst
Can create records and view their own data and analytics

Viewer
Can only access limited dashboard summary

Inactive users are restricted at middleware level and cannot access protected routes.

## Data Models

User
name
email
password
role
isActive

Record
amount
type which can be income or expense
category
date
note
createdBy reference to user

## API Endpoints

### Authentication

POST /auth/register
Creates a new user with default role viewer

Request body

{
"name": "User",
"email": "[user@example.com](mailto:user@example.com)",
"password": "123456"
}

POST /auth/login
Authenticates user and returns JWT token

Request body

{
"email": "[user@example.com](mailto:user@example.com)",
"password": "123456"
}

### User Management

GET /users
Returns all users
Access: admin only

PATCH /users/:id/role
Updates user role
Access: admin only

Request body

{
"role": "analyst"
}

PATCH /users/:id/status
Toggles user active or inactive status
Access: admin only

### Financial Records

POST /records
Creates a financial record
Access: admin, analyst

Request body

{
"amount": 1000,
"type": "income",
"category": "salary",
"date": "2025-04-01",
"note": "Salary payment"
}

GET /records
Returns records with filtering and pagination
Access: admin, analyst

Query parameters

type
category
startDate
endDate
page
limit

Example

GET /records?type=expense&category=food&page=1&limit=10

PUT /records/:id
Updates a record
Access: admin only

DELETE /records/:id
Deletes a record
Access: admin only

### Dashboard APIs

GET /dashboard/summary
Returns total income, total expense, and net balance
Access: admin, analyst, viewer

GET /dashboard/category
Returns totals grouped by category
Access: admin, analyst

GET /dashboard/trends
Returns monthly income and expense trends
Access: admin, analyst

GET /dashboard/recent
Returns latest records
Access: admin, analyst

## Filtering and Pagination

Filtering is supported using query parameters:

type
category
startDate
endDate

Pagination parameters:

page
limit

Response includes:

count
page
totalPages
data

## Access Control Implementation

Authentication middleware verifies JWT tokens and attaches user information to requests.

Authorization middleware restricts routes based on user roles.

Inactive users are blocked from accessing any protected endpoints.

Data isolation is enforced so that non admin users can only access their own records.

## Validation and Error Handling

Zod is used for validating request payloads.

Invalid inputs return appropriate error messages and status codes.

Common error scenarios handled:

invalid credentials
unauthorized access
forbidden actions
invalid input data

## Database and Data Handling

MongoDB is used for data persistence.

Mongoose is used for schema definition and queries.

ObjectId is used for relationships between users and records.

Aggregation pipelines are used for dashboard analytics.

Type conversion to ObjectId is handled explicitly to ensure accurate querying.

## Additional Features

JWT based authentication
Role based authorization
User status management
Filtering and pagination
Dashboard analytics
Recent activity tracking
Seed script for admin setup

## Assumptions and Design Decisions

Users are assigned viewer role by default during registration

Admin role is required for managing users and full system control

Analysts can create records but cannot modify or delete existing records

Viewers are restricted to limited dashboard access

Data isolation ensures users only access their own records unless they are admin

Seed script is provided to simplify evaluator testing

## Conclusion

This project demonstrates a well structured backend system with clear separation of concerns, robust access control, and practical data processing. The implementation focuses on correctness, maintainability, and real world backend design principles.
yes make it more consise