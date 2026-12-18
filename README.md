# LUMÉRA Beauty – Online Cosmetics Website

## Project Overview

LUMÉRA Beauty is a full-stack cosmetics website designed to showcase beauty and skincare products. It provides a platform where customers can explore beauty products and contact the business through an online contact form.

The project combines a responsive frontend with a Node.js and Express.js backend and MongoDB database integration.

## Features

### Frontend
- Attractive and responsive cosmetics website.
- Beauty and skincare product showcase.
- Product categories.
- Product images and descriptions.
- Contact form for customer inquiries.
- User-friendly navigation.
- Modern and elegant design.

### Backend
- RESTful API using Node.js and Express.js.
- MongoDB database integration.
- Product management API.
- Contact form API.
- Mongoose data models.
- JSON request handling.
- Environment variable configuration.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript
- Bootstrap (if used in the frontend)

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

## Project Structure

```text
LUMÉRA-Beauty/
│
├── Frontend/
│   ├── index.html
│   ├── products.html
│   ├── contact.html
│   ├── style.css
│   ├── script.js
│   └── images/
│
├── Backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── contactRoutes.js
│   ├── controllers/
│   ├── server.js
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

*Note: Adjust the file structure above to match your actual project folders and filenames.*

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/products` | Retrieve beauty products |
| POST | `/api/contact` | Submit customer contact form |

## Installation and Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Backend

```bash
cd Backend
```

### 3. Install Dependencies

```bash
npm install
```

### 5. Start Backend Server

```bash
npm start
```

The backend server runs at:

`http://localhost:5000`

## Database

MongoDB is used to store application data, including beauty products and customer contact information.

## Project Purpose

The purpose of LUMÉRA Beauty is to provide an elegant online platform for showcasing cosmetics and skincare products while demonstrating full-stack web development skills.

## Author

Developed as a Full-Stack Web Development Project.

## License

This project was developed for educational purposes.

