# Postman Guide

## 1. What is Postman?

Postman is an app that sends an API request and shows the answer. You do not need a React page to test the backend. You fill in the URL, the method, and the JSON body, then click Send.

## 2. Why do we use Postman?

The React screens are not built yet. Postman lets you prove that login, centers, registration, and the dashboard work before you write the frontend.

## 3. What is an API request?

A request is one question from a client to the server. It has a method, a URL, headers, and sometimes a body.

## 4. What are GET, POST, PUT, and DELETE?

| Method | Simple meaning | Example in this project |
| --- | --- | --- |
| GET | Read data | List all centers |
| POST | Create something, or send login details | Create a center, register, log in |
| PUT | Change an existing record | Update a center |
| DELETE | Remove a record | Delete a center |

## 5. What is the request URL?

The URL is the address of one API. The base in this project is:

```text
http://localhost:5000/api
```

Login is that base plus `/admin/login`:

```text
http://localhost:5000/api/admin/login
```

In the collection this is written as `{{baseUrl}}/admin/login`. `{{baseUrl}}` is a variable. Postman replaces it before sending.

## 6. What are headers?

A header is extra information about the request. For a JSON body, set:

```text
Content-Type: application/json
```

GET requests in this project do not need that header. There is no Authorization header, because this project does not use tokens.

## 7. What is the request body?

The body is the data you send. Login sends the username and password in the body. GET requests do not have a body.

In Postman, choose **Body**, then **raw**, then **JSON**.

## 8. What is JSON?

JSON is text that looks like a JavaScript object. Keys and strings use double quotes.

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Pincode must stay in quotes: `"500001"`. Without quotes, JSON treats it as a number.

## 9. What is a response?

The response is the server's answer. In this project it is JSON with `success`, `message`, and `data`. Postman shows it in the lower panel. Also look at the status code next to the status text.

## 10. What are HTTP status codes?

| Code | Meaning for you |
| --- | --- |
| 200 | The request worked |
| 201 | A new record was created |
| 400 | You sent bad or missing data |
| 401 | Username, email, or password is wrong |
| 404 | That id or URL does not exist |
| 409 | The email is already used |
| 500 | The server hit an unexpected error. Read the terminal |

## Import the collection and the environment

1. Install Postman and open it.
2. Click **Import**.
3. Choose these two files from the `postman` folder:
   - `Vaccination_Center_Management.postman_collection.json`
   - `Vaccination_Center_Environment.postman_environment.json`
4. At the top right, open the environment dropdown.
5. Select **Vaccination Center Environment**.
6. Click the eye icon. You should see:

| Variable | Value |
| --- | --- |
| baseUrl | `http://localhost:5000/api` |
| adminUsername | `admin` |
| adminPassword | `admin123` |
| centerId | empty until you create a center |
| patientId | empty until you register or log in |
| patientEmail | `rahul@example.com` |

`centerId` and `patientId` are filled by the test scripts after a successful create or register. You can also paste an id by hand.

`secondCenterId` is not in the environment file at the start. The second create request saves it when you send that request.

Start the backend first (`npm run dev`) and make sure MongoDB is running. If the server is stopped, Postman shows a red connection error. That is not a status code from our API.

## How variables work

`{{baseUrl}}` means "put the baseUrl value here".

`{{centerId}}` means "put the saved center id here".

If you call **Get Vaccination Center By ID** before **Create Vaccination Center**, the URL has an empty id and the call fails. Run the create request first. Open the **Tests** tab if you want to see the small script that saves the id.

## Correct order for the full story

Do these clicks from top to bottom. Skip **Delete** until the end.

1. **Admin Login**
2. **Create Vaccination Center** (Hyderabad, pincode 500001)
3. **Create Second Vaccination Center** (Secunderabad, pincode 500003)
4. **Get All Vaccination Centers** (you should see both)
5. **Get Vaccination Center By ID** (uses the Hyderabad id)
6. **Update Vaccination Center** (changes the Hyderabad description and reporting time only)
7. **Patient Registration** (Rahul, pincode 500001)
8. **Patient Login**
9. **Get Patient Dashboard**
10. **Get All Patient Assignments**
11. **Patient Logout**
12. **Admin Logout**
13. **Delete Vaccination Center** (deletes Secunderabad only)

Rahul must be assigned to Hyderabad, because both use pincode `500001`. He must not be assigned to Secunderabad.

After step 7, open the Hyderabad center again. `availableSlots` should be `19` if it started at `20`.

Run **Patient Registration** only once for `rahul@example.com`. The second click returns `409` and `Email is already registered`. Change `patientEmail` in the environment if you want another patient.

## Step by step for every request

### Admin Login

- Method: POST
- URL: `{{baseUrl}}/admin/login`
- Header: `Content-Type: application/json`
- Body:

```json
{
  "username": "{{adminUsername}}",
  "password": "{{adminPassword}}"
}
```

- Expect status `200`, `success: true`, and `data.username` equal to `admin`.
- A wrong password returns `401` and `Invalid username or password`.

### Create Vaccination Center

- Method: POST
- URL: `{{baseUrl}}/admin/centers`
- Header: `Content-Type: application/json`
- Body:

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

- Expect status `201`.
- Copy `data._id` if the test script did not save it. That value is `centerId`.

### Create Second Vaccination Center

- Method: POST
- URL: `{{baseUrl}}/admin/centers`
- Same headers.
- Body:

```json
{
  "centerName": "Secunderabad Vaccination Center",
  "address": "45 Station Road, Secunderabad",
  "city": "Secunderabad",
  "pincode": "500003",
  "vaccineName": "Covaxin",
  "vaccinationDate": "2026-12-22",
  "reportingTime": "11:00 AM",
  "availableSlots": 15,
  "description": "Report 15 minutes early."
}
```

- Expect status `201` and pincode `500003`.
- The script saves this id as `secondCenterId`. It does not replace `centerId`.

### Get All Vaccination Centers

- Method: GET
- URL: `{{baseUrl}}/admin/centers`
- No body.
- Expect status `200` and a `data` array.

### Get Vaccination Center By ID

- Method: GET
- URL: `{{baseUrl}}/admin/centers/{{centerId}}`
- Expect status `200` and the Hyderabad center.
- Try the URL with `abc` instead of the id. Expect `400` and `Please provide a valid id`.

### Update Vaccination Center

- Method: PUT
- URL: `{{baseUrl}}/admin/centers/{{centerId}}`
- Header: `Content-Type: application/json`
- Body:

```json
{
  "description": "Bring your ID card and wear a mask.",
  "reportingTime": "10:00 AM"
}
```

- Expect status `200` and `data.reportingTime` equal to `10:00 AM`.
- This sample does not change pincode or slots.

### Get All Patient Assignments

- Method: GET
- URL: `{{baseUrl}}/admin/assignments`
- Expect status `200` and an array.
- After Rahul registers, one item should show his name, email, age, city, pincode, the Hyderabad center name, address, date, reporting time, and status `Assigned`.

### Delete Vaccination Center

- Method: DELETE
- URL: `{{baseUrl}}/admin/centers/{{secondCenterId}}`
- No body.
- Expect status `200` and `data.cancelledAssignments` as a number.
- Run **Create Second Vaccination Center** before this, or `secondCenterId` is empty.
- This deletes Secunderabad, not Hyderabad.

### Admin Logout

- Method: POST
- URL: `{{baseUrl}}/admin/logout`
- Body: `{}`
- Expect status `200` and `success: true`.

### Patient Registration

- Method: POST
- URL: `{{baseUrl}}/patients/register`
- Header: `Content-Type: application/json`
- Body:

```json
{
  "name": "Rahul",
  "email": "{{patientEmail}}",
  "password": "rahul123",
  "age": 21,
  "gender": "Male",
  "height": 175,
  "weight": 68,
  "city": "Hyderabad",
  "pincode": "500001"
}
```

- Expect status `201`.
- `data.patient` must not contain `password`.
- `data.vaccinationCenter.centerName` should be `Hyderabad Vaccination Center`.
- `data.vaccinationCenter.pincode` should be `500001`.
- `data.assignment.status` should be `Assigned`.
- The script saves `data.patient._id` into `patientId`.

To see the "no center" message, register a new email with pincode `999999` before any center uses that pincode. Status is still `201`, `vaccinationCenter` is `null`, and the message says no center is available for that pincode.

### Patient Login

- Method: POST
- URL: `{{baseUrl}}/patients/login`
- Body:

```json
{
  "email": "{{patientEmail}}",
  "password": "rahul123"
}
```

- Expect status `200`.
- `data._id` is the patient id. `data` has no `password`.
- Change the password to `wrong` and expect `401`.

### Get Patient Dashboard

- Method: GET
- URL: `{{baseUrl}}/patients/dashboard/{{patientId}}`
- Expect status `200`.
- `data.patient` has Rahul's details.
- `data.assignmentStatus` is `Assigned`.
- `data.vaccinationCenter` has the center name, address, city, pincode, vaccine name, date, and reporting time.

### Patient Logout

- Method: POST
- URL: `{{baseUrl}}/patients/logout`
- Body: `{}`
- Expect status `200` and `success: true`.

## If a test script fails

Open the **Test Results** tab.

- Status code mismatch: read `message` in the body. A `409` on register means that email is already saved.
- `centerId` is empty: send **Create Vaccination Center** again and check that the environment is selected.
- Connection error: the server is not running, or the port is not 5000.
