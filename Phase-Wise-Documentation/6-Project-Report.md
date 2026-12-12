
# RentNest – Project Report

## 1. Introduction
RentNest is a MERN Stack-based house rental and property listing web application. It helps users browse available rental properties and find property details based on their preferences.

## 2. Objectives
- To develop a user-friendly rental property website.
- To display available rental properties.
- To search properties by location and other filters.
- To provide detailed information about each property.
- To store property and enquiry data using MongoDB.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend development |
| Node.js | Server-side runtime |
| HTML | Page structure |
| CSS | Styling |
| JavaScript | Application functionality |
| Vite | Frontend development tool |

## 4. Main Features
- Responsive home page.
- Property listing display.
- Search properties by title and location.
- Property details modal.
- Favourite property selection.
- Backend API for property management.
- MongoDB models for properties and enquiries.

## 5. System Architecture

The project follows the MERN Stack architecture:

1. React.js provides the user interface.
2. React communicates with the backend through API requests.
3. Node.js and Express.js process API requests.
4. MongoDB stores property and enquiry information.

## 6. Database Design

### Property Collection
Stores property information such as:
- Property title
- Location
- Monthly rent
- Property type
- Number of bedrooms
- Area
- Description
- Image information

### Enquiry Collection
Stores enquiry-related information submitted through the backend API.

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/properties | Get all properties |
| GET | /api/properties/:id | Get property by ID |
| POST | /api/properties | Add a property |
| POST | /api/enquiries | Submit an enquiry |

## 8. Installation and Execution

### Step 1: Install Dependencies
```bash
npm install
npm run install:all
```

### Step 2: Configure Environment
Create a `.env` file inside the server folder using `.env.example` as a reference.

Configure the MongoDB connection URL.

### Step 3: Seed Sample Data
```bash
node server/seed.js
```

### Step 4: Run the Project
```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

## 9. Testing

The following test cases can be used to check the application:

| Test Case | Expected Result |
|---|---|
| Open home page | Property listing should display |
| Search by location | Matching properties should display |
| Open property details | Property details should appear |
| Select favourite | Favourite selection should update |
| Get properties API | Property data should be returned |
| Connect MongoDB | Database connection should succeed |

## 10. Limitations
- User login and registration are not implemented.
- Favourite selections are not permanently stored.
- Add Property and Enquiry APIs are available, but their frontend forms are not connected.
- Online payment is not included.

## 11. Future Enhancements
- Add user registration and login.
- Add owner and tenant dashboards.
- Connect property submission forms.
- Connect enquiry forms to the backend.
- Store favourite properties permanently.
- Add property image upload.
- Improve validation and security.
- Deploy the application online.

## 12. Conclusion

RentNest is a house rental and property listing web application developed using the MERN Stack. It demonstrates frontend development, backend API integration, database connectivity, and property searching functionality.

The project can be enhanced further by adding authentication, additional user features, and online deployment.
