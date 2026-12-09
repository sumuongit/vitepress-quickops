# QuickOps Website

A full-stack website developed for QuickOps, using VitePress and Vue.js for the frontend and Node.js, Express.js and MongoDB for backend services.

The application provides a product website with content management capabilities, user authentication, blog publishing and contact enquiry functionality.

## Features

### Website and Frontend
- Product website built with VitePress and Vue.js.
- Responsive user interface using Vuetify.
- Website pages for product information, solutions, pricing and contact enquiries.
- Blog listing and individual blog detail pages.
- Rich-text content editing using Vue Quill.
- HTTP communication with backend services using Axios.

### User Authentication
- User registration and sign-in.
- JWT-based authentication.
- Access token and refresh token handling.
- Secure password hashing using bcrypt.
- Forgot-password and password-reset functionality.
- Token validation and sign-out functionality.

### Blog Management
- Create, read, update and delete blog posts.
- Blog content management with title, author, category, date and description.
- Blog banner image upload.
- Dynamic blog detail pages.
- Open Graph metadata generation for social media sharing and search engine crawlers.

### Contact Enquiries
- Contact form submission.
- Backend email processing using Nodemailer.
- SMTP-based email integration.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | VitePress, Vue.js |
| UI Framework | Vuetify |
| Rich Text Editor | Vue Quill |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API Communication | Axios, REST APIs |
| File Upload | Multer |
| Email | Nodemailer, SMTP |
| Development Tools | ESLint, Prettier, Nodemon |

## Project Structure

```text
vitepress-quickops/
│
├── root/
│   ├── .vitepress/
│   │   └── config.mts
│   └── ...                 # VitePress website source
│
├── server/
│   ├── controller/         # Request controllers
│   ├── data/               # Data access layer
│   ├── middleware/         # Authentication and upload middleware
│   ├── model/              # Mongoose models
│   ├── routes/             # API routes
│   ├── service/            # Business logic
│   ├── utils/              # Email and utility functions
│   └── index.js            # Express application entry point
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB database
- Git
- A code editor such as Visual Studio Code

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sumuongit/vitepress-quickops.git

cd vitepress-quickops
```

### 2. Install Frontend Dependencies

From the project root directory:

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

### 4. Configure Environment Variables

The project uses separate environment configurations for the VitePress frontend and Express backend.

**Backend configuration**

Copy the root environment template:

```bash
cp .env.example .env
```

Configure the MongoDB connection, JWT secret, frontend origins and SMTP credentials in the root `.env` file.

**Frontend configuration**

Copy the VitePress environment template:

```bash
cp root/.env.example root/.env
```

Configure the development and production API base URLs:

```env
VITE_DEV_BASE_URL=http://localhost:5004
VITE_PRO_BASE_URL=https://quickops.io
```

Update these values according to your local and production environments.

**Important:** Environment files contain configuration values and potentially sensitive credentials. Do not commit `.env` files to version control. The `.env.example` files contain placeholders for reference and should not contain actual secrets.

### 5. Run the Application

From the project root directory:

```bash
npm run dev
```

This starts the VitePress development server and the Express backend server concurrently.

The VitePress development server uses port `4202` by default, while the Express backend uses port `5004` unless configured otherwise.

### 6. Run the Frontend Separately

```bash
npm run root:dev
```

### 7. Build the Frontend

```bash
npm run root:build
```

### 8. Run Code Linting

```bash
npm run lint
```

## Backend API Overview

The Express backend exposes REST API endpoints for authentication, blog management and contact enquiries.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/signin` | Authenticate a user |
| POST | `/api/auth/signout` | Sign out |
| POST | `/api/auth/refreshToken` | Refresh access token |
| POST | `/api/auth/forgotPassword` | Request password reset |
| POST | `/api/auth/validateResetToken` | Validate password reset token |
| POST | `/api/auth/resetPassword` | Reset password |

### Blog Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/blog/create` | Create a blog post |
| GET | `/api/blog/read/:id` | Retrieve a blog post |
| GET | `/api/blog/read-all` | Retrieve all blog posts |
| PATCH | `/api/blog/update/:id` | Update a blog post |
| DELETE | `/api/blog/delete/:id` | Delete a blog post |

The create, update and delete operations require authentication middleware.

### Contact Enquiries

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/send-email-query` | Submit a contact enquiry |

## Application Architecture

The application follows a frontend-backend architecture:

1. **Frontend:** VitePress and Vue.js provide the website interface and user interactions.
2. **API Layer:** Express.js exposes REST endpoints for authentication, blog management and contact enquiries.
3. **Business Logic:** Controllers and service layers handle application operations.
4. **Data Access:** Mongoose manages communication with MongoDB.
5. **Authentication:** JWT-based access tokens and refresh tokens support authenticated operations.
6. **Email Integration:** Nodemailer handles email delivery through the configured SMTP service.

## Development Notes

- The frontend and backend maintain separate dependency configurations.
- MongoDB connection details and authentication secrets are configured through environment variables.
- The production deployment requires the frontend build output to be made available to the Express server's static-file directory.
- SMTP configuration is required for email-related functionality.

## License

Add a repository-level license only if you have the rights to license the project and its included components.
