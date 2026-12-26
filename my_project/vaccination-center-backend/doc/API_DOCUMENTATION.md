# API Documentation

Base URL: `http://localhost:5000/api`

Every JSON response uses this shape.

Success:

```json
{
  "success": true,
  "message": "Short sentence about what happened",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Short sentence about what went wrong"
}
```

`data` is an object for one record, an array for a list, and sometimes `null` inside an object.

Requests that send a body need this header:

```text
Content-Type: application/json
```

There is no token header. This project does not use JWT.

Dates in responses look like `"2026-12-20T00:00:00.000Z"`. That is a normal JSON date. Centers also include `createdAt` and `updatedAt`. Those are added by Mongoose.

A browser check, not part of the module list: open `http://localhost:5000`. You get `success: true` and the message `Vaccination Center API is running`.

Unknown URLs return status `404` and the message `API route not found`.

---

## A. Admin APIs

### 1. Admin login

| | |
| --- | --- |
| Module | Admin |
| Purpose | Check the admin username and password |
| Method | POST |
| URL | `http://localhost:5000/api/admin/login` |
| Header | `Content-Type: application/json` |
| Path parameters | None |

Request body:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Success, status `200`:

```json
{
  "success": true,
  "message": "Admin login successful",
  "data": {
    "username": "admin"
  }
}
```

Wrong username or password, status `401`:

```json
{
  "success": false,
  "message": "Invalid username or password"
}
```

Missing username, status `400`:

```json
{
  "success": false,
  "message": "Username is required"
}
```

The password is never sent back.

### 2. Admin logout

| | |
| --- | --- |
| Module | Admin |
| Purpose | Practice a logout button. No server session is cancelled |
| Method | POST |
| URL | `http://localhost:5000/api/admin/logout` |
| Header | `Content-Type: application/json` |
| Path parameters | None |

Request body can be empty:

```json
{}
```

Success, status `200`:

```json
{
  "success": true,
  "message": "Logout successful. Clear the admin details on the frontend. This API does not use a server session.",
  "data": {}
}
```

### 3. Create vaccination center

| | |
| --- | --- |
| Module | Admin |
| Purpose | Save a new center |
| Method | POST |
| URL | `http://localhost:5000/api/admin/centers` |
| Header | `Content-Type: application/json` |
| Path parameters | None |

Request body:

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

`description` may be left out. `pincode` must be a string of 6 digits. `availableSlots` must be a whole number, 0 or more.

Success, status `201`:

```json
{
  "success": true,
  "message": "Vaccination center created successfully",
  "data": {
    "_id": "674f0a01a1b2c3d4e5f60021",
    "centerName": "Hyderabad Vaccination Center",
    "address": "12 Lake Road, Hyderabad",
    "city": "Hyderabad",
    "pincode": "500001",
    "vaccineName": "Covishield",
    "vaccinationDate": "2026-12-20T00:00:00.000Z",
    "reportingTime": "09:30 AM",
    "availableSlots": 20,
    "description": "Bring your ID card.",
    "createdAt": "2026-12-11T04:00:00.000Z",
    "updatedAt": "2026-12-11T04:00:00.000Z"
  }
}
```

If patients with this pincode were already waiting, they are assigned now and `availableSlots` in the response is the count left after those assignments.

Missing center name, status `400`:

```json
{
  "success": false,
  "message": "Center name is required"
}
```

Other `400` messages you can get: `Address is required`, `City is required`, `Pincode must be a 6 digit string.`, `Vaccine name is required`, `Vaccination date is required`, `Vaccination date is not valid`, `Reporting time is required`, `Available slots must be a whole number, 0 or more`.

### 4. Get all vaccination centers

| | |
| --- | --- |
| Module | Admin |
| Purpose | List every center |
| Method | GET |
| URL | `http://localhost:5000/api/admin/centers` |
| Header | None |
| Path parameters | None |
| Request body | None |

Success, status `200`:

```json
{
  "success": true,
  "message": "Vaccination centers fetched successfully",
  "data": []
}
```

`data` is an array of center objects. The array is empty when no center exists. `success` is still `true`.

### 5. Get vaccination center by id

| | |
| --- | --- |
| Module | Admin |
| Purpose | Read one center |
| Method | GET |
| URL | `http://localhost:5000/api/admin/centers/674f0a01a1b2c3d4e5f60021` |
| Header | None |
| Path parameters | `id` — the center `_id` |
| Request body | None |

Success, status `200`:

```json
{
  "success": true,
  "message": "Vaccination center fetched successfully",
  "data": {
    "_id": "674f0a01a1b2c3d4e5f60021",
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
}
```

Bad id, status `400`:

```json
{
  "success": false,
  "message": "Please provide a valid id"
}
```

Unknown id, status `404`:

```json
{
  "success": false,
  "message": "Vaccination center not found"
}
```

### 6. Update vaccination center

| | |
| --- | --- |
| Module | Admin |
| Purpose | Change one or more fields of a center |
| Method | PUT |
| URL | `http://localhost:5000/api/admin/centers/674f0a01a1b2c3d4e5f60021` |
| Header | `Content-Type: application/json` |
| Path parameters | `id` — the center `_id` |

Send only the fields you want to change:

```json
{
  "description": "Bring your ID card and wear a mask.",
  "reportingTime": "10:00 AM"
}
```

Success, status `200`:

```json
{
  "success": true,
  "message": "Vaccination center updated successfully",
  "data": {
    "_id": "674f0a01a1b2c3d4e5f60021",
    "centerName": "Hyderabad Vaccination Center",
    "reportingTime": "10:00 AM",
    "description": "Bring your ID card and wear a mask.",
    "availableSlots": 19
  }
}
```

The real `data` object includes every center field, not only the ones you changed.

Rules:

- Patients who are already `Assigned` to this center are not moved, even if you change the pincode.
- After the update, waiting patients whose pincode matches the center may take free slots. The returned `availableSlots` is the number left after that.
- An empty body returns `400` and `Please send at least one field to update`.
- A missing center returns `404`.

### 7. Delete vaccination center

| | |
| --- | --- |
| Module | Admin |
| Purpose | Remove a center and clean up its assignments |
| Method | DELETE |
| URL | `http://localhost:5000/api/admin/centers/674f0a01a1b2c3d4e5f60022` |
| Header | None |
| Path parameters | `id` — the center `_id` |
| Request body | None |

Success, status `200`:

```json
{
  "success": true,
  "message": "Vaccination center deleted successfully. Related patient assignments were cancelled.",
  "data": {
    "cancelledAssignments": 1
  }
}
```

`cancelledAssignments` is how many `Assigned` rows were marked `Cancelled`. The center id on those rows is removed, so the database does not keep a broken reference.

If a different center still has the same pincode and free slots, waiting patients can be assigned there in a new row. The old row stays `Cancelled`.

Unknown id returns `404`. A bad id returns `400`.

### 8. Get all patient assignments

| | |
| --- | --- |
| Module | Admin |
| Purpose | See patients and the centers they were given |
| Method | GET |
| URL | `http://localhost:5000/api/admin/assignments` |
| Header | None |
| Path parameters | None |
| Request body | None |

Success, status `200`:

```json
{
  "success": true,
  "message": "Assignments fetched successfully",
  "data": [
    {
      "assignmentId": "674f0a01a1b2c3d4e5f60031",
      "status": "Assigned",
      "assignedDate": "2026-12-11T04:10:00.000Z",
      "patient": {
        "_id": "674f0a01a1b2c3d4e5f60011",
        "name": "Rahul",
        "email": "rahul@example.com",
        "age": 21,
        "city": "Hyderabad",
        "pincode": "500001"
      },
      "vaccinationCenter": {
        "_id": "674f0a01a1b2c3d4e5f60021",
        "centerName": "Hyderabad Vaccination Center",
        "address": "12 Lake Road, Hyderabad",
        "city": "Hyderabad",
        "pincode": "500001",
        "vaccineName": "Covishield",
        "vaccinationDate": "2026-12-20T00:00:00.000Z",
        "reportingTime": "10:00 AM"
      }
    }
  ]
}
```

If the center was deleted, `vaccinationCenter` is `null` and `status` is `Cancelled`. `data` is `[]` when nobody has been assigned yet.

---

## B. Patient APIs

### 1. Patient registration

| | |
| --- | --- |
| Module | Patient |
| Purpose | Save a patient and assign a center when the pincode matches |
| Method | POST |
| URL | `http://localhost:5000/api/patients/register` |
| Header | `Content-Type: application/json` |
| Path parameters | None |

Request body:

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

All of these fields are required. Email must look like an email. Age must be a positive whole number. Height and weight must be numbers greater than 0. Pincode must be a 6 digit string.

Assigned, status `201`:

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
    },
    "assignment": {
      "_id": "674f0a01a1b2c3d4e5f60031",
      "status": "Assigned",
      "assignedDate": "2026-12-11T04:10:00.000Z"
    }
  }
}
```

Rahul's pincode is `500001`, so he is assigned to Hyderabad, not to a center whose pincode is `500003`. The center in this response already shows one slot used.

No matching center, or no free slots, status `201` still:

```json
{
  "success": true,
  "message": "Registration successful, but no vaccination center is currently available for your pincode.",
  "data": {
    "patient": {
      "_id": "674f0a01a1b2c3d4e5f60013",
      "name": "Rahul",
      "email": "rahul@example.com",
      "age": 21,
      "gender": "Male",
      "height": 175,
      "weight": 68,
      "city": "Hyderabad",
      "pincode": "500001"
    },
    "vaccinationCenter": null,
    "assignment": null
  }
}
```

The patient is saved. When a center with that pincode and free slots is created or updated later, the server can assign the waiting patient.

Duplicate email, status `409`:

```json
{
  "success": false,
  "message": "Email is already registered"
}
```

Bad email, status `400`:

```json
{
  "success": false,
  "message": "Email format is not valid"
}
```

The password is not included in `data.patient`.

### 2. Patient login

| | |
| --- | --- |
| Module | Patient |
| Purpose | Check email and password |
| Method | POST |
| URL | `http://localhost:5000/api/patients/login` |
| Header | `Content-Type: application/json` |
| Path parameters | None |

Request body:

```json
{
  "email": "rahul@example.com",
  "password": "rahul123"
}
```

Success, status `200`. Here `data` is the patient object itself. It is not nested under `patient`.

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "_id": "674f0a01a1b2c3d4e5f60011",
    "name": "Rahul",
    "email": "rahul@example.com",
    "age": 21,
    "gender": "Male",
    "height": 175,
    "weight": 68,
    "city": "Hyderabad",
    "pincode": "500001"
  }
}
```

Save `data._id`. The dashboard URL needs it.

Wrong email or password, status `401`:

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

The message is the same for both mistakes.

### 3. Patient dashboard

| | |
| --- | --- |
| Module | Patient |
| Purpose | Personal details plus the assigned center |
| Method | GET |
| URL | `http://localhost:5000/api/patients/dashboard/674f0a01a1b2c3d4e5f60011` |
| Header | None |
| Path parameters | `id` — the patient `_id` from registration or login |
| Request body | None |

Assigned, status `200`:

```json
{
  "success": true,
  "message": "Dashboard fetched successfully",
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
    "assignmentStatus": "Assigned",
    "vaccinationCenter": {
      "_id": "674f0a01a1b2c3d4e5f60021",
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

Not assigned yet, status `200`:

```json
{
  "success": true,
  "message": "No vaccination center is assigned yet",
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
    "vaccinationCenter": null,
    "assignmentStatus": null
  }
}
```

This is not an error. Show the patient, and show the message where the center card would be.

Unknown patient, status `404`:

```json
{
  "success": false,
  "message": "Patient not found"
}
```

### 4. Patient logout

| | |
| --- | --- |
| Module | Patient |
| Purpose | Practice a logout button. No server session is cancelled |
| Method | POST |
| URL | `http://localhost:5000/api/patients/logout` |
| Header | `Content-Type: application/json` |
| Path parameters | None |

Request body:

```json
{}
```

Success, status `200`:

```json
{
  "success": true,
  "message": "Logout successful. Clear the patient details on the frontend. This API does not use a server session.",
  "data": {}
}
```

On the React page, remove the saved patient after this call. The server does not remember who was logged in.

---

## Status codes used by this project

| Code | When you see it |
| --- | --- |
| 200 | Read, update, delete, login, or logout worked |
| 201 | A center or a patient was created |
| 400 | The body or the id is not valid |
| 401 | Login details are wrong |
| 404 | That record or route was not found |
| 409 | That email is already registered |
| 500 | Unexpected server error. Read the terminal for the real message |
