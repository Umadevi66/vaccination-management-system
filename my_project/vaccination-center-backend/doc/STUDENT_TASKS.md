# Student Tasks

Build the React frontend after you can call these APIs in Postman. Use the backend as it is. Do not add JWT.

Suggested API base:

```text
http://localhost:5000/api
```

Axios puts the HTTP body on `response.data`. Our JSON also has a `data` field. The records are at `response.data.data`.

```jsx
const response = await axios.get("http://localhost:5000/api/admin/centers");
const centers = response.data.data;
const message = response.data.message;
```

With fetch:

```jsx
const response = await fetch("http://localhost:5000/api/admin/centers");
const result = await response.json();
const centers = result.data;
```

Call the API inside `useEffect` when the page opens. Do not call `fetch` in the component body, or it can run again and again.

This classroom app can keep the logged-in person in `localStorage`. That is only so the page remembers the id after refresh. It is not real security.

```jsx
localStorage.setItem("patient", JSON.stringify(result.data));
```

On logout, call the logout API, then `localStorage.removeItem("patient")`.

---

## Phase 1: Admin module

### Task 1. Admin login page

- Fields: username, password.
- POST `http://localhost:5000/api/admin/login`.
- If `success` is true, go to the admin dashboard.
- If status is 401, show `Invalid username or password`.

### Task 2. Admin dashboard

- Show a simple layout with links or buttons:
  - All centers
  - Add center
  - All assignments
  - Logout

### Task 3. Display all vaccination centers

- GET `http://localhost:5000/api/admin/centers` when the page loads.
- Show center name, city, pincode, vaccine name, date, reporting time, and available slots.
- Show a loading line while you wait.
- If the array is empty, show `No centers yet`.

### Task 4. Create vaccination center form

- POST `http://localhost:5000/api/admin/centers`.
- Send pincode as a string.
- On 201, show the success message and go back to the list.
- On 400, show `response.data.message` under the form.

### Task 5. Update vaccination center

- GET `http://localhost:5000/api/admin/centers/:id` to fill the form.
- PUT the same URL with the edited fields.
- Do not send an empty body.

### Task 6. Delete vaccination center

- Ask "Are you sure?" before you delete.
- DELETE `http://localhost:5000/api/admin/centers/:id`.
- Then load the list again.
- Remember: assigned patients for that center become `Cancelled`.

### Task 7. Display all patient assignments

- GET `http://localhost:5000/api/admin/assignments`.
- Show patient name, email, age, city, pincode, center name, address, vaccination date, reporting time, and status.
- If `vaccinationCenter` is null, show `Center removed` instead of crashing.

### Task 8. Admin logout

- POST `http://localhost:5000/api/admin/logout`.
- Clear the saved admin on the page and go to the login screen.
- The server message tells you that no session was stored. That is expected.

## Phase 2: Patient module

### Task 1. Patient registration page

- Fields: name, email, password, age, gender, height, weight, city, pincode.
- POST `http://localhost:5000/api/patients/register`.
- If a center comes back, show its name on the next screen.
- If `vaccinationCenter` is null, show the message from the API. Registration still worked.
- If status is 409, show `Email is already registered`.

### Task 2. Patient login page

- POST `http://localhost:5000/api/patients/login`.
- Save `data._id` and the other patient fields.
- Wrong password: show the error message. Do not show a password from the server. The server never sends one.

### Task 3. Patient dashboard

- GET `http://localhost:5000/api/patients/dashboard/:id` with the saved id.
- Show name, email, age, gender, height, weight, city, and pincode.
- If `vaccinationCenter` exists, show center name, address, city, pincode, vaccine name, date, reporting time, and `assignmentStatus`.
- If it is null, show `No vaccination center is assigned yet`.

### Task 4. Patient logout

- POST `http://localhost:5000/api/patients/logout`.
- Remove the patient from `localStorage` and go to the login page.

## Phase 3: API integration and testing

- Use one base URL constant so you do not repeat the host in every file.
- Every page that loads data needs a loading state and an error state.
- Show `message` from the JSON for both success and failure.
- Check `response.ok` with fetch, or the status with axios, before you treat the call as a success.
- Test this path yourself:
  1. Admin logs in.
  2. Admin creates Hyderabad, pincode `500001`, 20 slots.
  3. Admin creates Secunderabad, pincode `500003`.
  4. Rahul registers with pincode `500001`.
  5. Rahul logs in and sees the Hyderabad center, not Secunderabad.
  6. Admin opens assignments and sees Rahul.
  7. Both users can log out.

## 3 day plan

### Day 1 — Backend check and admin screens

- Run MongoDB and `npm run dev`.
- Import Postman and finish the admin requests in `doc/POSTMAN_GUIDE.md`.
- Build admin login, the center list, the create form, and logout.

### Day 2 — Rest of admin, then patient screens

- Add update, delete, and the assignment table.
- Build patient registration, login, and dashboard.
- Handle the case where no center matches the pincode.

### Day 3 — Full flow and fixes

- Connect every button to the real API.
- Add loading text and error text on each page.
- Run the 7-step test in Phase 3.
- Fix any page that crashes when `vaccinationCenter` is null.

## Done when

- A new center shows up in the list after create.
- Update changes the reporting time on the screen.
- Delete removes the center.
- Rahul with pincode `500001` sees only the matching center.
- A patient with an unknown pincode can still register.
- Passwords are never shown on the page after login.
