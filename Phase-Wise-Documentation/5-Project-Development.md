
# Phase 5: Project Development

## 1. Introduction

Project Development is the fifth phase of the RentNest project. In this phase, the planned system is implemented using MERN Stack technologies.

The application is divided into frontend, backend and database components.

## 2. Technologies Used

- MongoDB – Database
- Express.js – Backend Framework
- React.js – Frontend Library
- Node.js – Server-side Runtime
- CSS – Styling
- Mongoose – MongoDB Object Modelling

## 3. Frontend Development

The frontend is developed using React.js.

The main frontend functionalities include:

- Displaying rental properties.
- Searching properties by title and location.
- Viewing property details.
- Saving favourite properties.
- Displaying property information using cards.
- Responsive website layout using CSS.

## 4. Backend Development

The backend is developed using Node.js and Express.js.

The backend provides REST API endpoints to manage property and enquiry data.

Main backend operations:

- Fetch all properties.
- Fetch property details by ID.
- Add new property records.
- Submit property enquiries.
- Check server health.

## 5. Database Development

MongoDB is used as the database.

Mongoose is used to define database schemas and interact with MongoDB.

Two database models are created:

### Property Model

Stores:
- Property title
- Location
- Monthly rent
- Description
- Number of bedrooms
- Property type

### Enquiry Model

Stores:
- Customer name
- Email address
- Phone number
- Enquiry message
- Related property ID

## 6. Project Folder Structure

```text
RentNest/
│
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── styles.css
│
├── server/
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   ├── .env.example
│   ├── models/
│   │   ├── Property.js
│   │   └── Enquiry.js
│   └── routes/
│       ├── propertyRoutes.js
│       └── enquiryRoutes.js
│
├── Phase-Wise-Documentation/
├── package.json
├── README.md
└── .gitignore
```

## 7. API Implementation

| Method | API Endpoint | Function |
|---|---|---|
| GET | /api/health | Check server status |
| GET | /api/properties | Get property list |
| GET | /api/properties/:id | Get property details |
| POST | /api/properties | Add property |
| POST | /api/enquiries | Submit enquiry |

## 8. Database Initialization

Sample property records can be inserted into MongoDB using the seed.js file.

The application uses the MongoDB connection string configured in the environment file.

## 9. Version Control

GitHub is used to maintain and manage the project source code.

The project files are organized into separate frontend, backend and documentation folders.

## 10. Conclusion

The development phase implements the RentNest application using MERN Stack technologies. React.js handles the frontend, Express.js and Node.js handle backend operations, and MongoDB stores application data.
