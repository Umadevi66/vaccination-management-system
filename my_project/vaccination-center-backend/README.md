# Vaccination Center Management System

A beginner backend for BTech students. An admin adds vaccination centers. A patient registers with a pincode. The API assigns a center only when the pincode matches and a slot is free.

This is a classroom project. It is not a real medical system.

## 1. Project introduction

### What is this system?

A vaccination center management system keeps two lists:

- places that give vaccines
- people who need a vaccine

The admin manages the places. The patient registers, logs in, and sees where to go.

### Why are we building it?

You already know a little JavaScript and React. This project is the missing half: a server that stores data and answers HTTP requests. You will call these APIs from React later.

### What problem does it solve?

Without a backend, a React page forgets the centers when you refresh. This API saves centers and patients in MongoDB and connects a patient to a center by pincode.

Example: Rahul's pincode is `500001`. The Hyderabad center also uses `500001`. Rahul is assigned there. A Secunderabad center with pincode `500003` is ignored for Rahul.

### What will you learn?

- What a REST API is
- How Express routes, controllers, and MongoDB fit together
- How to test with Postman before you build the React screens
- How React will later use `fetch` or axios, `useEffect`, and forms

## 2. Technology stack

| Technology | Simple meaning | Why this project uses it |
| --- | --- | --- |
| Node.js | Runs JavaScript outside the browser | The server is a JavaScript program |
| Express.js | A small library that maps URLs to functions | `/api/admin/centers` needs a function to run |
| MongoDB | A database that stores JSON-like documents | Centers, patients, and assignments live here |
| Mongoose | A helper that describes fields and talks to MongoDB | We define required fields once and reuse them |
| REST API | A style of URL plus GET, POST, PUT, or DELETE | Each screen action becomes one of these calls |
| Postman | An app that sends those calls without React | You can prove the API works before the UI exists |

Other small packages:

- `dotenv` reads the `.env` file
- `cors` allows a React app on another port to call this server
- `nodemon` restarts the server when you save a file

Passwords in this project are plain text so the login check is easy to read. A real app must never do that. See section 14.

## 3. Project modules

### Admin module

The classroom admin is created at startup.

- Username: `admin`
- Password: `admin123`

| Feature | What the admin does | Example |
| --- | --- | --- |
| Admin login | Sends username and password | `admin` / `admin123` returns success |
| Admin dashboard | A React page you will build later | Buttons for centers and assignments |
| Create vaccination center | Saves a center with a pincode and slot count | Hyderabad, pincode `500001`, 20 slots |
| View vaccination centers | Lists every center | The list shows both Hyderabad and Secunderabad |
| Update vaccination center | Changes fields such as reporting time | `09:30 AM` becomes `10:00 AM` |
| Delete vaccination center | Removes the center | Linked assignments are marked `Cancelled` |
| View patient assignments | Sees which patient got which center | Rahul is listed under Hyderabad |
| Logout | A demo button | The React page forgets the admin. The server has no session to cancel |

### Patient module

| Feature | What the patient does | Example |
| --- | --- | --- |
| Patient registration | Sends personal details and a pincode | Rahul, `rahul@example.com`, pincode `500001` |
| Patient login | Sends email and password | A wrong password returns an error |
| Patient dashboard | Reads personal details and the center | Rahul sees Hyderabad, not Secunderabad |
| View personal information | Name, email, age, gender, height, weight, city, pincode | Shown from the dashboard API |
| View assigned center | Name, address, vaccine, date, time, status | Shown only when a center was assigned |
| Logout | A demo button | The React page removes the saved patient |

If no center has Rahul's pincode, registration still succeeds. The message says no center is available for that pincode.

## 4. Project architecture

React does not talk to MongoDB. React talks to Express. Express talks to MongoDB through Mongoose.

```mermaid
flowchart LR
  reactApp[ReactFrontend]
  routes[ExpressRoutes]
  controllers[Controllers]
  models[MongooseModels]
  database[(MongoDB)]

  reactApp -->|"HTTP request JSON"| routes
  routes --> controllers
  controllers --> models
  models --> database
  database --> models
  models --> controllers
  controllers -->|"JSON response"| routes
  routes -->|"success, message, data"| reactApp
```

What happens on one request:

1. React sends `POST /api/patients/register` with JSON.
2. `patientRoutes.js` calls `registerPatient`.
3. The controller checks the fields, saves the patient, and may create an assignment.
4. Mongoose writes to MongoDB.
5. The controller sends `{ success, message, data }`.
6. React reads that JSON and updates the page.

## 5. Project directory structure

```text
vaccination-center-backend/
├── config/
│   └── db.js
├── controllers/
│   ├── adminController.js
│   └── patientController.js
├── models/
│   ├── Admin.js
│   ├── Patient.js
│   ├── VaccinationCenter.js
│   └── PatientVaccination.js
├── routes/
│   ├── adminRoutes.js
│   └── patientRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── utils/
│   ├── assignCenter.js
│   ├── response.js
│   └── validate.js
├── doc/
│   ├── PROJECT_OVERVIEW.md
│   ├── DATABASE_DESIGN.md
│   ├── API_DOCUMENTATION.md
│   ├── POSTMAN_GUIDE.md
│   └── STUDENT_TASKS.md
├── postman/
│   ├── Vaccination_Center_Management.postman_collection.json
│   └── Vaccination_Center_Environment.postman_environment.json
├── .env
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

| Path | Purpose |
| --- | --- |
| `config/db.js` | Connects to MongoDB and creates the default admin |
| `controllers` | The steps for each API: check input, read or write the database, send JSON |
| `models` | The four collections and their fields |
| `routes` | Connects a URL and a method to a controller function |
| `middleware/errorMiddleware.js` | Turns unexpected errors into a JSON error |
| `utils/response.js` | Builds the `{ success, message, data }` shape |
| `utils/validate.js` | Checks empty fields, email, pincode, age, and slots |
| `utils/assignCenter.js` | Matches a patient to a center by exact pincode |
| `doc` | Longer notes for class |
| `postman` | Files you import into Postman |
| `server.js` | Starts Express, connects the database, and mounts `/api` |
| `package.json` | Project name, library list, and the `start` / `dev` scripts |
| `.env` | Port and MongoDB address on your machine |

`node_modules` appears after `npm install`. Do not edit it.

## 6. Database design

Four collections:

1. **Admin** — login only
2. **Patient** — registered people
3. **VaccinationCenter** — places and free slots
4. **PatientVaccination** — the link between a patient and a center

### Admin

Purpose: the classroom admin account.

| Field | Type | Required |
| --- | --- | --- |
| username | String | Yes, unique |
| password | String | Yes |

Example:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

### Patient

Purpose: one registered person. Email cannot be repeated. Pincode is a String so leading zeros are kept.

| Field | Type | Required |
| --- | --- | --- |
| name | String | Yes |
| email | String | Yes, unique |
| password | String | Yes |
| age | Number | Yes |
| gender | String | Yes |
| height | Number | Yes |
| weight | Number | Yes |
| city | String | Yes |
| pincode | String | Yes, 6 digits |

Example:

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "password": "rahul123",
  "age": 21,
  "gender": "Male",
  "height": 175,
  "weight": 68,
  "city": "Hyderabad",
  "pincode": "500001"
}
```

### VaccinationCenter

Purpose: one place that gives one vaccine on a date. `availableSlots` is how many more patients it can take.

| Field | Type | Required |
| --- | --- | --- |
| centerName | String | Yes |
| address | String | Yes |
| city | String | Yes |
| pincode | String | Yes, 6 digits |
| vaccineName | String | Yes |
| vaccinationDate | Date | Yes |
| reportingTime | String | Yes |
| availableSlots | Number | Yes, 0 or more |
| description | String | No |

Example:

```json
{
  "centerName": "Hyderabad Vaccination Center",
  "address": "12 Lake Road, Hyderabad",
  "city": "Hyderabad",
  "pincode": "500001",
  "vaccineName": "Covishield",
  "vaccinationDate": "2026-12-20T00:00:00.000Z",
  "reportingTime": "09:30 AM",
  "availableSlots": 20,
  "description": "Bring your ID card."
}
```

### PatientVaccination

Purpose: stores the assignment. It does not copy the whole patient or the whole center. It stores their ids.

| Field | Type | Required |
| --- | --- | --- |
| patientId | ObjectId | Yes, reference to Patient |
| vaccinationCenterId | ObjectId | Reference to VaccinationCenter. Cleared if that center is deleted |
| assignedDate | Date | Set when the row is created |
| status | String | `Assigned`, `Completed`, or `Cancelled` |

Example:

```json
{
  "patientId": "674f0a01a1b2c3d4e5f60011",
  "vaccinationCenterId": "674f0a01a1b2c3d4e5f60021",
  "assignedDate": "2026-12-11T04:10:00.000Z",
  "status": "Assigned"
}
```

### How they relate

```mermaid
erDiagram
  ADMIN {
    string username
    string password
  }
  PATIENT ||--o{ PATIENT_VACCINATION : has
  VACCINATION_CENTER ||--o{ PATIENT_VACCINATION : receives
  PATIENT {
    string name
    string email
    string pincode
  }
  VACCINATION_CENTER {
    string centerName
    string pincode
    number availableSlots
  }
  PATIENT_VACCINATION {
    objectId patientId
    objectId vaccinationCenterId
    string status
  }
```

Admin is not linked to the other three. Patient and VaccinationCenter meet only through PatientVaccination.

### ObjectId and references, in simple words

MongoDB gives every record an `_id`, called an ObjectId. It looks like `674f0a01a1b2c3d4e5f60021`.

A reference is that id saved in another collection. `patientId` means "this assignment belongs to the patient with this `_id`".

`populate()` swaps the id for the real name, email, and center fields when we build the JSON response. You can see that in the assignment list and the patient dashboard.

More sample documents, with matching ids, are in `doc/DATABASE_DESIGN.md`.

## 7. Sample database records

These documents show the shape of the data. They are examples for learning. MongoDB creates the real `_id` values when you use the API. The only record inserted by itself is the admin user, and its real id will differ.

The ids below are written so the links match.

### Admin

```json
{
  "_id": "674f0a01a1b2c3d4e5f60001",
  "username": "admin",
  "password": "admin123"
}
```

### Two patients

Rahul will match Hyderabad (`500001`). Anita will match Secunderabad (`500003`).

```json
{
  "_id": "674f0a01a1b2c3d4e5f60011",
  "name": "Rahul",
  "email": "rahul@example.com",
  "password": "rahul123",
  "age": 21,
  "gender": "Male",
  "height": 175,
  "weight": 68,
  "city": "Hyderabad",
  "pincode": "500001"
}
```

```json
{
  "_id": "674f0a01a1b2c3d4e5f60012",
  "name": "Anita",
  "email": "anita@example.com",
  "password": "anita123",
  "age": 19,
  "gender": "Female",
  "height": 162,
  "weight": 54,
  "city": "Secunderabad",
  "pincode": "500003"
}
```

The API never returns `password`. It is shown here only so you can see the stored document.

### Two centers

```json
{
  "_id": "674f0a01a1b2c3d4e5f60021",
  "centerName": "Hyderabad Vaccination Center",
  "address": "12 Lake Road, Hyderabad",
  "city": "Hyderabad",
  "pincode": "500001",
  "vaccineName": "Covishield",
  "vaccinationDate": "2026-12-20T00:00:00.000Z",
  "reportingTime": "09:30 AM",
  "availableSlots": 19,
  "description": "Bring your ID card."
}
```

```json
{
  "_id": "674f0a01a1b2c3d4e5f60022",
  "centerName": "Secunderabad Vaccination Center",
  "address": "45 Station Road, Secunderabad",
  "city": "Secunderabad",
  "pincode": "500003",
  "vaccineName": "Covaxin",
  "vaccinationDate": "2026-12-22T00:00:00.000Z",
  "reportingTime": "11:00 AM",
  "availableSlots": 14,
  "description": "Report 15 minutes early."
}
```

`availableSlots` started at 20 and 15. Each sample assignment below has already used one slot.

### Two assignments

```json
{
  "_id": "674f0a01a1b2c3d4e5f60031",
  "patientId": "674f0a01a1b2c3d4e5f60011",
  "vaccinationCenterId": "674f0a01a1b2c3d4e5f60021",
  "assignedDate": "2026-12-11T04:10:00.000Z",
  "status": "Assigned"
}
```

```json
{
  "_id": "674f0a01a1b2c3d4e5f60032",
  "patientId": "674f0a01a1b2c3d4e5f60012",
  "vaccinationCenterId": "674f0a01a1b2c3d4e5f60022",
  "assignedDate": "2026-12-11T04:20:00.000Z",
  "status": "Assigned"
}
```

Rahul's patient id points at Rahul. His center id points at Hyderabad. Both pincodes are `500001`, so he is not placed in Secunderabad.

## 8. Business logic

1. The admin creates centers. Each center has a pincode and a number of free slots.
2. A patient registers and sends a pincode.
3. The server searches for a center whose pincode is exactly the same, with `availableSlots` greater than 0.
4. If several centers match, the oldest one is used.
5. The server creates a PatientVaccination row with status `Assigned`.
6. The center's `availableSlots` goes down by 1.
7. The dashboard reads the patient and populates the center.
8. The admin assignment list shows both sides.

Rahul, pincode `500001`, is assigned to Hyderabad Vaccination Center. He is not assigned to Secunderabad, pincode `500003`.

If no center matches, or every match has 0 slots:

- The patient is still saved.
- No assignment row is created.
- The response message is: `Registration successful, but no vaccination center is currently available for your pincode.`

When a center with that pincode is created later, or its free slots are updated, waiting patients can be assigned then. A patient who already has status `Assigned` is not moved.

Other rules:

- Email must be unique.
- A patient must register before login will succeed.
- One patient has only one active (`Assigned`) row.
- Changing a center's pincode does not move people who are already assigned to it.
- Deleting a center marks its assignments `Cancelled` and clears the center id, so no broken id remains.
- If another center has the same pincode and free slots, those waiting patients can be assigned there in a new row.

## 9. Complete API documentation

Base URL: `http://localhost:5000/api`

Header for any request that has a body:

```text
Content-Type: application/json
```

There is no Authorization header.

Success body:

```json
{
  "success": true,
  "message": "Vaccination center created successfully",
  "data": {}
}
```

Error body:

```json
{
  "success": false,
  "message": "Vaccination center not found"
}
```

Open `http://localhost:5000` in a browser to check that the server is up. That check is not in the Postman folders.

### A. Admin APIs

#### POST `/api/admin/login`

Purpose: admin login.

Body:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Success `200`:

```json
{
  "success": true,
  "message": "Admin login successful",
  "data": { "username": "admin" }
}
```

Error `401`:

```json
{
  "success": false,
  "message": "Invalid username or password"
}
```

Missing username is `400` with `Username is required`.

#### POST `/api/admin/logout`

Purpose: demo logout. No session is stored.

Body: `{}`

Success `200`:

```json
{
  "success": true,
  "message": "Logout successful. Clear the admin details on the frontend. This API does not use a server session.",
  "data": {}
}
```

#### POST `/api/admin/centers`

Purpose: create a center.

Body:

```json
{
  "centerName": "Hyderabad Vaccination Center",
  "address": "12 Lake Road, Hyderabad",
  "city": "Hyderabad",
  "pincode": "500001",
  "vaccineName": "Covishield",
  "vaccinationDate": "2026-12-20",
  "reportingTime": "09:30 AM",
  "availableSlots": 20,
  "description": "Bring your ID card."
}
```

Success `201`: `data` is the saved center, including `_id`. If waiting patients were assigned, `availableSlots` is the number left.

Error `400` examples: `Center name is required`, `Pincode must be a 6 digit string.`, `Available slots must be a whole number, 0 or more`, `Vaccination date is not valid`.

#### GET `/api/admin/centers`

Purpose: list centers. No body.

Success `200`: `data` is an array. It can be empty.

#### GET `/api/admin/centers/:id`

Purpose: one center. Path parameter `id` is the MongoDB `_id`.

Success `200`: `data` is the center.

Error `400`: `Please provide a valid id`.

Error `404`: `Vaccination center not found`.

#### PUT `/api/admin/centers/:id`

Purpose: update a center. Send only the fields that change.

```json
{
  "description": "Bring your ID card and wear a mask.",
  "reportingTime": "10:00 AM"
}
```

Success `200`: `data` is the full center after the update.

Already assigned patients are not moved if the pincode changes. Waiting patients of the current pincode may take free slots, and the returned slot count includes that.

Error `400`: `Please send at least one field to update`.

Error `404`: `Vaccination center not found`.

#### DELETE `/api/admin/centers/:id`

Purpose: delete a center and cancel its assignments. No body.

Success `200`:

```json
{
  "success": true,
  "message": "Vaccination center deleted successfully. Related patient assignments were cancelled.",
  "data": { "cancelledAssignments": 0 }
}
```

Error `404`: `Vaccination center not found`.

#### GET `/api/admin/assignments`

Purpose: list assignments with patient and center details. No body.

Success `200`: `data` is an array. Each item has `assignmentId`, `status`, `assignedDate`, `patient` (name, email, age, city, pincode), and `vaccinationCenter` (name, address, city, pincode, vaccine, date, reporting time). `vaccinationCenter` is `null` if the center was removed.

### B. Patient APIs

#### POST `/api/patients/register`

Purpose: create a patient and assign a matching center when possible.

Body:

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "password": "rahul123",
  "age": 21,
  "gender": "Male",
  "height": 175,
  "weight": 68,
  "city": "Hyderabad",
  "pincode": "500001"
}
```

Success `201` when a center is assigned:

```json
{
  "success": true,
  "message": "Registration successful. You have been assigned to a vaccination center.",
  "data": {
    "patient": {
      "_id": "674f0a01a1b2c3d4e5f60011",
      "name": "Rahul",
      "email": "rahul@example.com",
      "age": 21,
      "gender": "Male",
      "height": 175,
      "weight": 68,
      "city": "Hyderabad",
      "pincode": "500001"
    },
    "vaccinationCenter": {
      "centerName": "Hyderabad Vaccination Center",
      "pincode": "500001",
      "availableSlots": 19
    },
    "assignment": {
      "status": "Assigned"
    }
  }
}
```

The real center object includes the other center fields too. `patient` never includes `password`.

Success `201` when no center matches:

```json
{
  "success": true,
  "message": "Registration successful, but no vaccination center is currently available for your pincode.",
  "data": {
    "patient": { "name": "Rahul", "pincode": "500001" },
    "vaccinationCenter": null,
    "assignment": null
  }
}
```

Error `409`: `Email is already registered`.

Error `400` examples: `Email format is not valid`, `Age must be a positive whole number`, `Pincode must be a 6 digit string.`

#### POST `/api/patients/login`

Purpose: patient login.

```json
{
  "email": "rahul@example.com",
  "password": "rahul123"
}
```

Success `200`: `data` is the patient object, including `_id`, and not nested under `patient`. No password.

Error `401`: `Invalid email or password`.

#### GET `/api/patients/dashboard/:id`

Purpose: patient details plus the assigned center. Path parameter `id` is the patient `_id`.

Success `200` when assigned:

```json
{
  "success": true,
  "message": "Dashboard fetched successfully",
  "data": {
    "patient": {
      "name": "Rahul",
      "email": "rahul@example.com",
      "age": 21,
      "gender": "Male",
      "height": 175,
      "weight": 68,
      "city": "Hyderabad",
      "pincode": "500001"
    },
    "assignmentStatus": "Assigned",
    "vaccinationCenter": {
      "centerName": "Hyderabad Vaccination Center",
      "address": "12 Lake Road, Hyderabad",
      "city": "Hyderabad",
      "pincode": "500001",
      "vaccineName": "Covishield",
      "vaccinationDate": "2026-12-20T00:00:00.000Z",
      "reportingTime": "09:30 AM"
    }
  }
}
```

Success `200` when not assigned: message `No vaccination center is assigned yet`, `vaccinationCenter` is `null`, and `assignmentStatus` is `null`.

Error `404`: `Patient not found`.

#### POST `/api/patients/logout`

Purpose: demo logout.

Body: `{}`

Success `200`:

```json
{
  "success": true,
  "message": "Logout successful. Clear the patient details on the frontend. This API does not use a server session.",
  "data": {}
}
```

Field-by-field samples for every response are also in `doc/API_DOCUMENTATION.md`.

## 10. Project setup and execution

### What to install first

1. **Node.js** (LTS) from [https://nodejs.org](https://nodejs.org). npm comes with it. Check with `node -v` and `npm -v`.
2. **MongoDB Community Server** from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community). You can also use MongoDB Compass to look at the data.
3. **Postman** from [https://www.postman.com/downloads/](https://www.postman.com/downloads/).

### Steps

1. Copy or clone this project.
2. Open the `vaccination-center-backend` folder in VS Code or Cursor.
3. Open a terminal in that folder.
4. Run:

```bash
npm install
```

5. Check the `.env` file. This project already includes one. If you only have `.env.example`, copy it to `.env`.

```text
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/vaccination_center_db
```

6. Start MongoDB. On Windows, start the **MongoDB Server** service, or run `mongod` if that is how your lab machine is set up. The database `vaccination_center_db` is created when the first record is saved.
7. Run:

```bash
npm run dev
```

8. You should see:

```text
MongoDB connected successfully.
Default admin created. Log in with username: admin
Server started successfully.
Open http://localhost:5000
```

The second start says `Default admin already exists.` That is normal.

### `npm start` and `npm run dev`

| Command | What it does |
| --- | --- |
| `npm start` | Runs `node server.js` once. You restart it yourself after code changes |
| `npm run dev` | Runs `nodemon`. It restarts when you save a file. Use this while you study |

### How to know the server is running

- Browser: open `http://localhost:5000`. You should see `"Vaccination Center API is running"`.
- Postman: send **Admin Login**. Status `200` means the API and the database are both working.

If the terminal says `MongoDB connection failed`, MongoDB is not running or `MONGODB_URI` is wrong.

## 11. Postman setup and testing

### What is Postman?

Postman sends HTTP requests and shows the JSON answer. You use it before the React app exists.

### Why we use it

You can test create, read, update, delete, and login without building a form first. When React fails later, you already know whether the bug is in React or in the API.

### Import

1. Open Postman and click **Import**.
2. Import `postman/Vaccination_Center_Management.postman_collection.json`.
3. Import `postman/Vaccination_Center_Environment.postman_environment.json`.
4. At the top right, select the environment **Vaccination Center Environment**.
5. Open a request. Click **Send**.
6. The top of the response shows the status code. The body shows `success`, `message`, and `data`.

### Variables

`{{baseUrl}}` becomes `http://localhost:5000/api`.

After **Create Vaccination Center**, a test script stores `data._id` in `centerId`. After registration or login, it stores the patient id in `patientId`. Later requests use `{{centerId}}` and `{{patientId}}` so you do not paste ids by hand.

The second center id is saved as `secondCenterId` and is used only by Delete.

### Status codes you will see

| Code | Meaning |
| --- | --- |
| 200 | Read, update, delete, login, or logout worked |
| 201 | Center or patient was created |
| 400 | Missing or invalid fields, or a bad id |
| 401 | Wrong login |
| 404 | No record for that id |
| 409 | Email already registered |
| 500 | Unexpected error. Read the server terminal |

### Order to click

1. Admin Login
2. Create Vaccination Center (Hyderabad, `500001`)
3. Create Second Vaccination Center (Secunderabad, `500003`)
4. Get All Vaccination Centers
5. Get Vaccination Center By ID
6. Update Vaccination Center
7. Patient Registration (Rahul, `500001`)
8. Patient Login
9. Get Patient Dashboard
10. Get All Patient Assignments
11. Patient Logout
12. Admin Logout
13. Delete Vaccination Center (this removes Secunderabad, not Hyderabad)

The full click-by-click bodies are in `doc/POSTMAN_GUIDE.md`.

## 12. End-to-end application flow

1. Admin logs in with `admin` / `admin123`.
2. Admin creates Hyderabad Vaccination Center, pincode `500001`, 20 slots.
3. Admin creates Secunderabad Vaccination Center, pincode `500003`, 15 slots.
4. Rahul registers with pincode `500001`.
5. The server finds Hyderabad, creates an assignment, and sets Hyderabad's slots to 19. Secunderabad is not used.
6. Rahul logs in. The response includes his `_id` and does not include his password.
7. Rahul opens the dashboard and sees his details plus the Hyderabad center.
8. Admin opens the assignment list and sees Rahul, his email, age, city, pincode, the center name, address, date, reporting time, and status `Assigned`.

```mermaid
sequenceDiagram
  participant Admin
  participant API
  participant DB as MongoDB
  participant Rahul

  Admin->>API: POST /api/admin/login
  API->>DB: Find admin
  DB-->>API: Admin record
  API-->>Admin: Login successful

  Admin->>API: POST /api/admin/centers pincode 500001
  API->>DB: Save Hyderabad center
  API-->>Admin: Center created

  Admin->>API: POST /api/admin/centers pincode 500003
  API->>DB: Save Secunderabad center
  API-->>Admin: Center created

  Rahul->>API: POST /api/patients/register pincode 500001
  API->>DB: Save Rahul
  API->>DB: Assign Hyderabad and reduce slots
  API-->>Rahul: Assigned to Hyderabad

  Rahul->>API: POST /api/patients/login
  API-->>Rahul: Patient details and id

  Rahul->>API: GET /api/patients/dashboard/:id
  API->>DB: Patient plus center
  API-->>Rahul: Dashboard

  Admin->>API: GET /api/admin/assignments
  API-->>Admin: Rahul and Hyderabad center
```

## 13. Student learning outcomes

After this project you should be able to explain and use:

- REST API ideas: a URL, a method, a JSON body, and a JSON response
- HTTP methods GET, POST, PUT, and DELETE
- Status codes 200, 201, 400, 401, 404, and 409
- MongoDB create, read, update, and delete
- How a React page will call this API with axios or fetch
- `useEffect` for loading data when a page opens
- Form handling for login, registration, and the center form
- React routing for admin pages and patient pages
- State for the list of centers, the logged-in patient, loading, and errors
- Showing backend `message` and `data` on the screen

The React task list and a 3 day plan are in `doc/STUDENT_TASKS.md`.

## 14. Important notes

- This is a beginner project for a lab, not a product you should put on the public internet.
- Login is a simple username and password check. There is no JWT, no session, and no role middleware. That is intentional.
- Do not type real patient names, phone numbers, or medical details. Use names like Rahul and Anita.
- Do not deploy this version.
- Passwords are stored and compared as plain text so the code stays short. Never do this in a real application. The APIs do not send passwords back, but the database still holds them in a readable form.
- Do not add a hashing library or JWT unless your teacher asks for a later assignment. Learn this flow first.

More detail lives in the `doc` folder:

- `doc/PROJECT_OVERVIEW.md`
- `doc/DATABASE_DESIGN.md`
- `doc/API_DOCUMENTATION.md`
- `doc/POSTMAN_GUIDE.md`
- `doc/STUDENT_TASKS.md`
