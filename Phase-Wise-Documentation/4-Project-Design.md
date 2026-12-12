
# Phase 4: Project Design

## 1. Introduction

Project Design is the fourth phase of the RentNest project. In this phase, the overall architecture, system workflow, database structure and user interface design are defined.

## 2. System Architecture

RentNest follows the MERN Stack architecture.

The system consists of three main layers:

1. Frontend – React.js
2. Backend – Node.js and Express.js
3. Database – MongoDB

### Architecture Diagram

```text
       USER
         |
         v
   REACT FRONTEND
         |
         v
   EXPRESS REST API
         |
         v
      NODE.JS
         |
         v
      MONGODB
```

## 3. Frontend Design

The frontend is developed using React.js and CSS.

Main frontend components include:

- Application Header
- Home and Introduction Section
- Property Search Section
- Available Properties Section
- Property Details Section
- Favourite Property Option
- Footer Section

## 4. Backend Design

The backend is developed using Node.js and Express.js.

The backend handles requests from the React frontend.

Main backend operations:

- Fetch all properties.
- Search properties.
- Fetch property details by ID.
- Add new properties.
- Submit property enquiries.

## 5. Database Design

MongoDB is used to store application data.

Two main collections are designed.

### A. Property Collection

| Field | Data Type |
|---|---|
| _id | ObjectId |
| title | String |
| location | String |
| rent | Number |
| description | String |
| bedrooms | Number |
| propertyType | String |
| createdAt | Date |
| updatedAt | Date |

### B. Enquiry Collection

| Field | Data Type |
|---|---|
| _id | ObjectId |
| name | String |
| email | String |
| phone | String |
| message | String |
| property | ObjectId |
| createdAt | Date |
| updatedAt | Date |

## 6. API Design

The following REST API endpoints are designed for the application.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Check server status |
| GET | /api/properties | Fetch properties |
| GET | /api/properties/:id | Fetch property details |
| POST | /api/properties | Add a property |
| POST | /api/enquiries | Submit an enquiry |

## 7. User Interface Design

The user interface is designed to be simple and user-friendly.

- Clear navigation and headings.
- Search input for properties.
- Property cards to display information.
- Buttons for viewing details and saving favourites.
- Responsive layout for different screen sizes.

## 8. Design Considerations

- Simple and clean interface.
- Modular application structure.
- Separation of frontend and backend.
- Organized database models.
- Easy maintenance and future enhancement.

## 9. Conclusion

The project design phase defines the architecture, database structure, API endpoints and user interface of RentNest. It provides a blueprint for the development phase.
```
