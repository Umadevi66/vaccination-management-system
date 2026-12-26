# Project Overview

## What this project is

This is a beginner backend for a **Vaccination Center Management System**.

An admin creates vaccination centers. A patient registers with a pincode. The server looks for a center with that same pincode and a free slot. If it finds one, it assigns the patient to that center.

This is a classroom project. It teaches REST APIs. It is not a real hospital system.

## What you will practice

- Node.js and Express
- MongoDB and Mongoose
- Create, read, update, and delete (CRUD)
- Request JSON and response JSON
- Postman
- Later, calling these APIs from React

## Technology stack

| Tool | Role in this project |
| --- | --- |
| Node.js | Runs JavaScript on your computer |
| Express.js | Creates the API routes |
| MongoDB | Stores the data |
| Mongoose | Describes the data shape and talks to MongoDB |
| dotenv | Reads `PORT` and `MONGODB_URI` from `.env` |
| cors | Lets a React app call this API |
| nodemon | Restarts the server when you save a file |

The code is plain JavaScript. There is no TypeScript.

## Two modules

**Admin module**

- Log in with `admin` / `admin123`
- Create, view, update, and delete vaccination centers
- View which patient is assigned to which center
- A demo logout that does not keep a server session

**Patient module**

- Register
- Log in with email and password
- Open a dashboard with personal details and the assigned center
- A demo logout

There is no JWT, no session, and no login middleware. Any client that knows a URL can call it. That is on purpose, so the first version stays easy to read.

## How the code is arranged

```text
React page  ->  Express route  ->  controller  ->  Mongoose model  ->  MongoDB
```

The answer travels back the same way:

```text
MongoDB  ->  model  ->  controller  ->  JSON response  ->  React
```

Routes only map a URL to a function. Controllers hold the steps. Models hold the fields. This split keeps each file short enough to explain in class.

## Application flow

1. You start the server with `npm run dev`.
2. The server connects to MongoDB.
3. If the admin user does not exist, it is created.
4. The admin creates a center with a pincode and a slot count.
5. A patient registers with a pincode.
6. The server assigns the first matching center that still has slots.
7. One slot is used up.
8. The patient dashboard reads the patient and the center together.
9. The admin assignment list shows the same link.

If no center has that pincode, or every matching center has 0 slots, registration still works. The patient is saved, and the message says no center is available yet.

## Response shape

Success:

```json
{
  "success": true,
  "message": "Vaccination center created successfully",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Vaccination center not found"
}
```

`data` may be an object, an array, or `null` inside an object. Read `success` first.

## Where to go next

- Database fields: `doc/DATABASE_DESIGN.md`
- Every API: `doc/API_DOCUMENTATION.md`
- Postman clicks: `doc/POSTMAN_GUIDE.md`
- React tasks: `doc/STUDENT_TASKS.md`
- Full setup story: `README.md`
