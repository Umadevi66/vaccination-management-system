# Database Design

The database name is `vaccination_center_db`.

There are four collections. Mongoose creates them when the first record is saved. The admin record is created when the server starts.

MongoDB also adds two extra fields on every record:

- `createdAt` — when the record was created
- `updatedAt` — when the record was last changed

You do not send these fields in the request. Mongoose fills them in.

## 1. Admin

**Purpose:** one classroom login for the admin.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| username | String | Yes | Unique |
| password | String | Yes | Plain text in this classroom project only |

The server inserts this user if it is missing:

- username: `admin`
- password: `admin123`

API responses never send the password back.

## 2. Patient

**Purpose:** a person who registers for vaccination.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| name | String | Yes | |
| email | String | Yes | Unique. Saved in lower case |
| password | String | Yes | Plain text here only. Never returned by the API |
| age | Number | Yes | Whole number greater than 0 |
| gender | String | Yes | Example: Male, Female, Other |
| height | Number | Yes | Greater than 0. Decimals are allowed |
| weight | Number | Yes | Greater than 0. Decimals are allowed |
| city | String | Yes | |
| pincode | String | Yes | Exactly 6 digits |

Pincode is a String so a value like `050001` keeps the first zero. A JSON number cannot do that.

## 3. VaccinationCenter

**Purpose:** a place that gives a vaccine.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| centerName | String | Yes | |
| address | String | Yes | |
| city | String | Yes | |
| pincode | String | Yes | Exactly 6 digits |
| vaccineName | String | Yes | |
| vaccinationDate | Date | Yes | |
| reportingTime | String | Yes | Example: `09:30 AM` |
| availableSlots | Number | Yes | Whole number, 0 or more |
| description | String | No | Empty string if you skip it |

`availableSlots` means how many more patients this center can still take. It goes down by 1 each time a patient is assigned.

## 4. PatientVaccination

**Purpose:** the link between one patient and one center.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| patientId | ObjectId | Yes | Points at a Patient |
| vaccinationCenterId | ObjectId | No | Points at a VaccinationCenter. Cleared when that center is deleted |
| assignedDate | Date | No | Set when the assignment is created |
| status | String | No | `Assigned`, `Completed`, or `Cancelled`. Default is `Assigned` |

A patient may have only one row with status `Assigned`. Older rows may stay as `Cancelled`.

## How the collections are related

Admin stands alone. It is only for login.

Patient and VaccinationCenter do not store each other's ids directly. PatientVaccination sits in the middle and stores both ids. This kind of middle collection is a relationship.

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
    string password
    number age
    string gender
    number height
    number weight
    string city
    string pincode
  }
  VACCINATION_CENTER {
    string centerName
    string address
    string city
    string pincode
    string vaccineName
    date vaccinationDate
    string reportingTime
    number availableSlots
    string description
  }
  PATIENT_VACCINATION {
    objectId patientId
    objectId vaccinationCenterId
    date assignedDate
    string status
  }
```

Read the diagram like this: one patient can have many assignment rows over time, but only one of them should be `Assigned`. One center can have many patients, up to its slot count.

## What an ObjectId is

Every MongoDB record has an `_id`. That id looks like `674f0a01a1b2c3d4e5f60021`.

A **reference** stores that id in another collection instead of copying the whole record.

Example: PatientVaccination stores `patientId: 674f0a01a1b2c3d4e5f60011`. That id belongs to Rahul in the Patient collection.

`populate()` tells Mongoose: "Replace this id with the real patient (or center) so the API can show the name and email."

The admin assignment API uses `populate()`. The patient dashboard uses it too.

## What happens to the link

| Event | What the database does |
| --- | --- |
| Patient matches a center with free slots | A PatientVaccination row is created. Status is `Assigned`. Slots go down by 1 |
| No center matches | Patient is saved. No assignment row is created |
| Center pincode is edited | People already assigned to that center stay there. They are not moved |
| Center is deleted | Its assignment rows are set to `Cancelled`. The center id on those rows is cleared, so no broken id remains |
| Another center has the same pincode and free slots | Waiting patients, including people just cancelled, can receive a new `Assigned` row |

## Sample records

These samples are for reading. MongoDB creates the real `_id` values. Only the admin user is inserted automatically, and its real `_id` will not match the sample below.

The ids in this section are chosen so you can see that the references match.

### Admin

```json
{
  "_id": "674f0a01a1b2c3d4e5f60001",
  "username": "admin",
  "password": "admin123"
}
```

The password is shown here so you can see what is stored. The login API does not send it back. Do not store real passwords like this outside class.

### Patients

Rahul lives in pincode `500001`, so he matches the Hyderabad center.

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

Anita lives in pincode `500003`, so she matches the Secunderabad center.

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

### Vaccination centers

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

The slot counts above are already reduced by one because Rahul and Anita have been assigned. A new center starts at the number you send, such as 20, and then drops when a patient is assigned.

### Assignments

```json
{
  "_id": "674f0a01a1b2c3d4e5f60031",
  "patientId": "674f0a01a1b2c3d4e5f60011",
  "vaccinationCenterId": "674f0a01a1b2c3d4e5f60021",
  "assignedDate": "2026-12-11T04:10:00.000Z",
  "status": "Assigned"
}
```

Rahul's `patientId` is Rahul's `_id`. His `vaccinationCenterId` is the Hyderabad center. Both pincodes are `500001`. He is not sent to Secunderabad, because that pincode is `500003`.

```json
{
  "_id": "674f0a01a1b2c3d4e5f60032",
  "patientId": "674f0a01a1b2c3d4e5f60012",
  "vaccinationCenterId": "674f0a01a1b2c3d4e5f60022",
  "assignedDate": "2026-12-11T04:20:00.000Z",
  "status": "Assigned"
}
```

Anita matches Secunderabad only.
