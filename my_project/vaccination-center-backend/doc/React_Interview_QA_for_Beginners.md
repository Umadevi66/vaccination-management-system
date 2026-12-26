# React Interview Questions and Answers for Beginners

---

## 1. React, library, and pages

### Q1. What is React?

**Short answer:** React is a JavaScript library used to build the user interface. The screen is made of small pieces called components.

**More detail:** When data changes, React updates the screen. You describe what the screen should look like. You do not usually edit the page by hand with `document.getElementById`.

### Q2. Is React a library or a framework?

**Short answer:** React is a library. It only helps you build the UI. Routing, API calls, and a database are extra tools you add yourself.

**More detail:** A library means you call its code when you need it. A framework calls your code and gives you a full set of rules. Angular is a framework. React is a library. In daily talk people still say "React framework", but in an interview say library.

### Q3. What is the difference between a library and a framework?

**Short answer:** In a library, you are in charge and you call the library. In a framework, the framework is in charge and it calls your code.

**Example you can say:** React does not force a folder for routing. You add React Router only if you need pages. A framework usually expects that structure from day one.

### Q4. What is a multi page app and a single page app?

**Short answer:** A multi page app loads a new HTML page on every click. A single page app loads one HTML page, then JavaScript changes the content.

**More detail:**

| | Multi page (MPA) | Single page (SPA) |
| --- | --- | --- |
| Click | Browser asks the server for a new HTML file | JavaScript swaps the view |
| Feel | Full reload | Faster, menu usually stays |
| Example | Old college website with many `.html` files | Gmail, a React student portal |

React is normally used for SPAs.

### Q5. What are the building blocks of React?

**Short answer:** Components, JSX, props, state, and the Virtual DOM.

**One line each:**

- **Component:** one piece of the screen, like a card or a navbar.
- **JSX:** HTML-like code written inside JavaScript.
- **Props:** data the parent sends to the child.
- **State:** data the component remembers. When it changes, the screen updates.
- **Virtual DOM:** a light copy of the page in memory. React uses it to update only what changed.

---

## 2. Modules, JSX, and setup

### Q6. What is a module? What do import and export do?

**Short answer:** A module is a JavaScript file that can share code. `export` makes code available to other files. `import` uses that shared code.

**More detail:**

```js
// math.js
export function add(a, b) {
  return a + b;
}

// App.js
import { add } from "./math";
```

`export` creates the share. `import` uses it.

### Q7. What is the difference between default export and named export?

**Short answer:** A file has one default export. You can import it with any name. A named export must be imported with the same name, inside curly braces. A file can have many named exports.

```js
// utils.js
export default function multiply(a, b) {
  return a * b;
}
export function add(a, b) {
  return a + b;
}

// main.js
import multiply, { add } from "./utils";
```

The default import comes first. Named imports sit inside `{ }`.

### Q8. What is JSX?

**Short answer:** JSX looks like HTML, but it is written inside JavaScript. A tool converts it into normal JavaScript before the browser runs it.

**Rules to mention if they ask:**

- Return one parent, or use a Fragment `<> </>`.
- Use `className`, not `class`.
- Put JavaScript inside `{ }`.
- Close every tag, like `<img />` and `<input />`.
- Component names start with a capital letter.

### Q9. Why do we write className instead of class?

**Short answer:** JSX is JavaScript. `class` is a reserved word in JavaScript, so React uses `className` for the CSS class.

### Q10. What is Node.js? How is it different from npm?

**Short answer:** Node.js runs JavaScript on your computer, outside the browser. npm is the package manager that comes with Node. npm downloads libraries like React and Bootstrap.

| | Node.js | npm |
| --- | --- | --- |
| Job | Run JavaScript | Download packages and run scripts |
| Check | `node -v` | `npm -v` |

### Q11. What is the difference between npm install and npm start?

**Short answer:** `npm install` downloads the libraries listed in `package.json` into `node_modules`. `npm start` runs the start script and opens the dev server. In a Vite app the same idea is `npm run dev`.

**More detail:** Run `npm install` when you first get a project, or after someone adds a new library. Run `npm start` or `npm run dev` every time you want to see the app.

### Q12. What is package.json and node_modules?

**Short answer:** `package.json` is the project card. It stores the name, the scripts, and the library list. `node_modules` is the folder where those libraries are downloaded. Do not edit `node_modules`.

### Q13. How does a React app start?

**Short answer:** The browser opens one HTML file. That file has an empty `<div id="root">`. `main.jsx` or `index.js` finds that div and renders the `App` component inside it. `App` then renders child components.

```text
index.html  ->  main.jsx or index.js  ->  App  ->  child components
```

---

## 3. Components, props, and state

### Q14. What is a component?

**Short answer:** A component is a reusable piece of UI. It is usually a function that returns JSX. The name starts with a capital letter.

```jsx
function Welcome() {
  return <h1>Hello</h1>;
}
```

You use it like a tag: `<Welcome />`.

### Q15. What is the difference between a function component and a class component?

**Short answer:** A function component is a function that returns JSX and uses hooks for state. A class component extends `React.Component`, uses `render()`, and stores data in `this.state`. New code should use function components. Class components still appear in old projects and exam questions.

### Q16. What are props?

**Short answer:** Props are inputs passed from a parent to a child. They make one component reusable. The child should only read props, not change them.

```jsx
function Hello({ name }) {
  return <h1>Hello {name}</h1>;
}

<Hello name="Asha" />
```

### Q17. What is state? What is useState?

**Short answer:** State is the memory of a component. `useState` creates that memory. When you update state with the setter function, React draws the component again.

```jsx
const [count, setCount] = useState(0);
```

`count` is the value. `setCount` changes it. `0` is the start value.

### Q18. Why should we not change state directly?

**Short answer:** If you write `count = 1` or `items.push("pen")`, React does not know the data changed, so the screen can stay old. Always use the setter, and pass a new array or a new object.

```jsx
setItems([...items, "pen"]);          // right
setUser({ ...user, city: "Chennai" }); // right
```

### Q19. What is one-way data flow?

**Short answer:** Data moves from parent to child through props. The child does not change the parent's data directly. If the child needs a change, it calls a function the parent sent down.

### Q20. What is a hook?

**Short answer:** A hook is a special function whose name starts with `use`. It lets a function component remember state, call an API, or read shared data.

**Name these if they ask:**

| Hook | Job |
| --- | --- |
| `useState` | Remember data |
| `useEffect` | Run work after render, such as an API call |
| `useContext` | Read shared data |
| `useRef` | Point at a real input, or keep a value without redrawing |

Also know the names `useReducer`, `useMemo`, and `useCallback`. You do not need them for a first app.

### Q21. What are the rules of hooks?

**Short answer:** Call hooks at the top of the component, never inside `if`, `for`, or a nested function. Call them only from React components or custom hooks. The order of hook calls must stay the same on every render.

---

## 4. Lists, events, and forms

### Q22. How do you show a list in React?

**Short answer:** Use `map()` to turn each array item into JSX. Give each item a stable `key`, usually an id.

```jsx
{students.map((student) => (
  <li key={student.id}>{student.name}</li>
))}
```

### Q23. Why do we need key? Can we use the index?

**Short answer:** `key` helps React tell which row changed, was added, or was removed. An id from the data is the right key. The array index is okay only when the list never reorders, inserts in the middle, or deletes items.

### Q24. How are events written in React?

**Short answer:** React uses camel case: `onClick`, `onChange`, `onSubmit`. Pass the function. Do not call it.

```jsx
<button onClick={save}>Save</button>       // right
<button onClick={save()}>Save</button>     // wrong, runs immediately
```

If you need an argument, wrap it: `onClick={() => remove(id)}`.

### Q25. What is conditional rendering?

**Short answer:** It means showing different UI based on a condition. You can use `if` before `return`, a ternary `condition ? yes : no`, or `condition && <Tag />`.

```jsx
{isLogin ? <p>Welcome</p> : <p>Please login</p>}
{error && <p>{error}</p>}
```

### Q26. How do you handle a form submit in React?

**Short answer:** Put `onSubmit` on the `<form>`. Call `event.preventDefault()` so the page does not reload. Read the field values from state, or from a ref.

### Q27. What is a controlled component?

**Short answer:** React state holds the input value. The input has `value` and `onChange`. State is the source of truth.

```jsx
const [name, setName] = useState("");
<input value={name} onChange={(e) => setName(e.target.value)} />
```

### Q28. What is an uncontrolled component?

**Short answer:** The input holds its own value, like plain HTML. You read it when you need it, usually on submit, using `useRef`.

```jsx
const nameRef = useRef(null);
<input ref={nameRef} />
// nameRef.current.value
```

### Q29. How do you validate a form?

**Short answer:** On submit, after `preventDefault`, check the values. If something is wrong, store an error message in state and show it. If the values are fine, clear the error and continue.

Example checks: name is not empty, email contains `@`, phone has 10 digits.

---

## 5. Context, effects, API, routing, Virtual DOM

### Q30. What is props drilling?

**Short answer:** Props drilling means passing a prop through components that do not use it, only so a deep child can use it.

```text
App -> Page -> Sidebar -> Profile
```

If only `Profile` needs `user`, `Page` and `Sidebar` are just messengers.

### Q31. What is useContext? When do you use it?

**Short answer:** `useContext` lets a child read shared data without those middle props. You create a context, wrap the tree with a Provider, and call `useContext` where you need the value.

**When to use it:** the same data is needed by many distant components, like the logged-in user or the theme.

**When not to use it:** a parent talks only to its direct child. A normal prop is clearer.

### Q32. What is lifting state up?

**Short answer:** If two sibling components need the same data, keep that data in their closest parent and pass it down as props. Use this when the chain is short. Use context when the chain is deep.

### Q33. What is useEffect?

**Short answer:** `useEffect` runs extra work after React paints the screen. That work is a side effect, such as an API call, a timer, or changing the page title.

```jsx
useEffect(() => {
  // work
}, []);
```

| Dependency array | When it runs |
| --- | --- |
| `[]` | Once, after the first render |
| `[count]` | After first render, and again when `count` changes |
| missing | After every render. Avoid this as a beginner. |

### Q34. Why do we call an API inside useEffect, not in the component body?

**Short answer:** The component body runs on every render. An API call there can run again and again and cause an infinite loop. `useEffect` with `[]` runs the load once after the first paint.

### Q35. What is an API? What do GET, POST, PUT, and DELETE mean?

**Short answer:** An API is how two programs talk. Your React app asks a server, and the server answers, usually in JSON. Think of the API as a waiter between the screen and the database.

| Method | Meaning |
| --- | --- |
| GET | Read |
| POST | Create |
| PUT | Update |
| DELETE | Remove |

### Q36. What is the difference between fetch and axios?

**Short answer:** `fetch` is built into the browser. axios is a library you install with npm. axios puts the JSON data in `res.data` and has short methods: `get`, `post`, `put`, and `delete`. With `fetch`, you call `response.json()` yourself and check `response.ok`.

### Q37. What is React Router? Why use Link?

**Short answer:** React Router picks which component to show for a URL, without loading a new HTML file. That is how a React SPA changes pages.

Use `<Link to="/about">`, not `<a href="/about">`. `Link` changes the view inside the app. A plain `<a>` reloads the whole page.

Main pieces: `BrowserRouter`, `Routes`, `Route`, and `Link`.

### Q38. What is the Virtual DOM?

**Short answer:** The real DOM is the live page. The Virtual DOM is a JavaScript copy of that page in memory. When state changes, React builds a new copy, compares it with the old copy, and updates only the changed parts on the real page.

**Word for the compare step:** reconciliation. In simple words: React checks what changed, then touches only those pieces.

### Q39. What is the difference between the real DOM and the Virtual DOM?

**Short answer:** The real DOM is what the user sees in the browser. The Virtual DOM is not on the screen. It is a light copy React uses so it does not rebuild the whole page for a small change.

### Q40. How do you use CSS and Bootstrap in React?

**Short answer:** Import a CSS file and use `className`. For a value that changes with data, you can use an inline style object: `style={{ color: "red", fontSize: "20px" }}`.

For Bootstrap, run `npm install bootstrap`, import `bootstrap/dist/css/bootstrap.min.css` once in the start file, then use classes like `btn btn-primary` and `container`.

---

## 6. Short rapid questions

Say only the short line first. Add an example only if they ask.

| Question | Answer |
| --- | --- |
| Who made React? | Meta (Facebook). |
| What does SPA stand for? | Single Page Application. |
| What does JSX stand for? | JavaScript XML. |
| Which file is the HTML shell? | `index.html`, with `<div id="root">`. |
| Which file renders App? | `main.jsx` in Vite, or `index.js` in Create React App. |
| What is a prop? | Data sent from parent to child. |
| Can a child change props? | No. Props are read-only. |
| What does `useState` return? | A value and a setter function, inside an array. |
| What does `[]` in `useEffect` mean? | Run this effect once after the first render. |
| What does `e.preventDefault()` do? | Stops the browser's default action, such as a form reload. |
| What is `children`? | The content written between a component's opening and closing tags. |
| What is a Fragment? | `<> </>` groups tags without adding an extra div. |
| What is a key? | A stable id for a list item. |
| Controlled or uncontrolled is more common in React? | Controlled. State holds the input value. |
| What command adds a new library? | `npm install library-name` |
| What is StrictMode? | A development helper. It can run some functions twice to show bugs. It does not show a different UI to the user. |

---

## 7. Coding tasks and solutions

Try each task for 10 minutes before you open the solution.

### Task 1. A reusable welcome component

**Question:** Create a `Welcome` component that receives `name` and `dept` as props. Show two students from `App`.

**Solution:**

```jsx
function Welcome({ name, dept }) {
  return (
    <p>
      {name} is in {dept}
    </p>
  );
}

export default function App() {
  return (
    <div>
      <Welcome name="Asha" dept="CSE" />
      <Welcome name="Ravi" dept="ECE" />
    </div>
  );
}
```

**Why this is correct:** One component, two different props. The child only reads `name` and `dept`.

### Task 2. A counter

**Question:** Show a number that starts at 0. Add buttons for plus, minus, and reset.

**Solution:**

```jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Plus</button>
      <button onClick={() => setCount(count - 1)}>Minus</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
```

**Why this is correct:** The screen updates because `setCount` is used. `count = count + 1` would not update the UI.

### Task 3. Update an object and an array

**Question:** Store a student `{ name: "Asha", marks: 70 }`. One button adds 5 marks without losing the name. Store a subject list `["Maths"]`. Another button adds `"Physics"` without using `push`.

**Solution:**

```jsx
import { useState } from "react";

export default function Lab() {
  const [student, setStudent] = useState({ name: "Asha", marks: 70 });
  const [subjects, setSubjects] = useState(["Maths"]);

  function addMarks() {
    setStudent({ ...student, marks: student.marks + 5 });
  }

  function addSubject() {
    setSubjects([...subjects, "Physics"]);
  }

  return (
    <div>
      <p>
        {student.name}: {student.marks}
      </p>
      <button onClick={addMarks}>Add 5 marks</button>
      <p>{subjects.join(", ")}</p>
      <button onClick={addSubject}>Add Physics</button>
    </div>
  );
}
```

**Why this is correct:** `...` copies the old data into a new object or a new array. React then sees a new value.

### Task 4. Render an array of objects

**Question:** Show this list. Each row needs a key.

```js
const books = [
  { id: 1, title: "React", price: 400 },
  { id: 2, title: "DBMS", price: 350 },
];
```

**Solution:**

```jsx
export default function Books() {
  const books = [
    { id: 1, title: "React", price: 400 },
    { id: 2, title: "DBMS", price: 350 },
  ];

  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>
          {book.title} - Rs {book.price}
        </li>
      ))}
    </ul>
  );
}
```

**Why this is correct:** `map` returns one `<li>` per book. `key={book.id}` is stable.

### Task 5. Live search text

**Question:** An input should show the typed text under the box.

**Solution:**

```jsx
import { useState } from "react";

export default function Search() {
  const [word, setWord] = useState("");

  return (
    <div>
      <input
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Type here"
      />
      <p>You typed: {word}</p>
    </div>
  );
}
```

**Why this is correct:** This is a controlled input. `e.target.value` is the current text.

### Task 6. Show and hide a notice

**Question:** A button toggles a paragraph. The button text should switch between Show and Hide.

**Solution:**

```jsx
import { useState } from "react";

export default function Notice() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"}
      </button>
      {open && <p>Exam is on Monday.</p>}
    </div>
  );
}
```

**Why this is correct:** `!open` flips true and false. `&&` renders the paragraph only when `open` is true.

### Task 7. Pass or fail

**Question:** A component receives `marks`. Show `Pass` if marks are 40 or more. Otherwise show `Fail`. If marks are below 0, show `Invalid marks` and nothing else.

**Solution:**

```jsx
function Result({ marks }) {
  if (marks < 0) {
    return <p>Invalid marks</p>;
  }

  return <p>{marks >= 40 ? "Pass" : "Fail"}</p>;
}
```

**Why this is correct:** The `if` returns early for bad input. The ternary handles the normal pass or fail case.

### Task 8. Form with validation

**Question:** Build a controlled form with name and email. On submit, do not reload the page. Name must not be empty. Email must contain `@`. Show the error in red. On success, show a green saved message.

**Solution:**

```jsx
import { useState } from "react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setOk("");

    if (name.trim() === "") {
      setError("Name is required");
      return;
    }
    if (!email.includes("@")) {
      setError("Enter a valid email");
      return;
    }

    setError("");
    setOk("Saved for " + name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button type="submit">Save</button>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {ok && <p style={{ color: "green" }}>{ok}</p>}
    </form>
  );
}
```

**Why this is correct:** `preventDefault` stops the reload. `return` stops the function when a check fails. State controls both inputs and both messages.

### Task 9. Uncontrolled login check

**Question:** Read email and password with `useRef`. Show an error if either is empty or if the password is shorter than 6 characters.

**Solution:**

```jsx
import { useRef, useState } from "react";

export default function Login() {
  const emailRef = useRef(null);
  const passRef = useRef(null);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const email = emailRef.current.value;
    const password = passRef.current.value;

    if (email.trim() === "" || password.trim() === "") {
      setError("Email and password are required");
      return;
    }
    if (password.length < 6) {
      setError("Password needs 6 characters");
      return;
    }

    setError("");
    alert("Login clicked for " + email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input ref={emailRef} placeholder="Email" />
      <input ref={passRef} type="password" placeholder="Password" />
      <button type="submit">Login</button>
      {error && <p>{error}</p>}
    </form>
  );
}
```

**Why this is correct:** There is no `value` prop, so the inputs are uncontrolled. The values are read only on submit.

### Task 10. Remove an item from a list

**Question:** Show todo items. Each row has a Delete button that removes only that item.

**Solution:**

```jsx
import { useState } from "react";

export default function Todos() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Submit lab" },
    { id: 2, text: "Read notes" },
  ]);

  function removeTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.text}{" "}
          <button onClick={() => removeTodo(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
```

**Why this is correct:** `filter` returns a new array without that id. The click uses an arrow function so `removeTodo` gets the id and does not run during render.

### Task 11. Load data with useEffect and fetch

**Question:** When the page opens, load 5 posts from `https://jsonplaceholder.typicode.com/posts?_limit=5`. Show a loading line, then the titles. Show an error line if the call fails.

**Solution:**

```jsx
import { useEffect, useState } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );
        if (!response.ok) {
          throw new Error("Could not load posts");
        }
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

**Why this is correct:** The empty dependency array loads data once. `fetch` is not in the component body, so it does not loop.

### Task 12. axios POST

**Question:** On submit, send `{ title, body: "lab", userId: 1 }` to `https://jsonplaceholder.typicode.com/posts` with axios. Show the returned id.

**Solution:**

```jsx
import { useState } from "react";
import axios from "axios";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [newId, setNewId] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      { title, body: "lab", userId: 1 }
    );
    setNewId(res.data.id);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button type="submit">Add</button>
      {newId && <p>Created id: {newId}</p>}
    </form>
  );
}
```

**Install first:** `npm install axios`

**Why this is correct:** axios POST's second argument is the body. The created data is in `res.data`, not after a separate `.json()` call.

**PUT and DELETE, if they ask you to add them:**

```jsx
await axios.put("https://jsonplaceholder.typicode.com/posts/1", {
  id: 1,
  title: "Updated",
  body: "lab",
  userId: 1,
});

await axios.delete("https://jsonplaceholder.typicode.com/posts/1");
```

### Task 13. Three routes

**Question:** Build a small SPA with Home, Courses, and Contact. The header stays. Only the middle changes. Do not reload the page.

**Solution:**

```jsx
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

function Home() {
  return <p>Welcome to the student portal.</p>;
}

function Courses() {
  return <p>React, DBMS, OS</p>;
}

function Contact() {
  return <p>Email: lab@college.edu</p>;
}

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <nav>
          <Link to="/">Home</Link> | <Link to="/courses">Courses</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**Install first:** `npm install react-router-dom`

**Why this is correct:** `Link` changes the URL inside the SPA. `Route` chooses the component. The `<header>` is outside `<Routes>`, so it stays on every page.

### Task 14. Replace props drilling with context

**Question:** `App` has `user = "Asha"`. Only `Profile` displays it. `Page` and `Sidebar` should not receive a `user` prop.

**Solution:**

```jsx
import { createContext, useContext } from "react";

const UserContext = createContext();

export default function App() {
  return (
    <UserContext.Provider value="Asha">
      <Page />
    </UserContext.Provider>
  );
}

function Page() {
  return <Sidebar />;
}

function Sidebar() {
  return <Profile />;
}

function Profile() {
  const user = useContext(UserContext);
  return <h2>Hello {user}</h2>;
}
```

**Why this is correct:** The Provider holds the value. `Profile` reads it directly. The middle components do not forward props.

---

## 8. Find-the-bug tasks and solutions

These are common in fresher interviews. Say what is wrong, then say the fix.

### Bug 1. Click runs too early

```jsx
function App() {
  function save() {
    alert("Saved");
  }

  return <button onClick={save()}>Save</button>;
}
```

**What is wrong:** `save()` calls the function during render. The alert shows before the click.

**Fix:**

```jsx
<button onClick={save}>Save</button>
```

### Bug 2. State array is edited directly

```jsx
function App() {
  const [items, setItems] = useState(["Pen"]);

  function add() {
    items.push("Book");
    setItems(items);
  }

  return <button onClick={add}>Add</button>;
}
```

**What is wrong:** `push` changes the old array. React may not see a new value, so the list may not update.

**Fix:**

```jsx
function add() {
  setItems([...items, "Book"]);
}
```

### Bug 3. Form reloads the page

```jsx
function App() {
  const [name, setName] = useState("");

  function handleSubmit() {
    alert(name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Send</button>
    </form>
  );
}
```

**What is wrong:** The browser submits the form and reloads the page. State is lost.

**Fix:**

```jsx
function handleSubmit(e) {
  e.preventDefault();
  alert(name);
}
```

### Bug 4. API call in the component body

```jsx
function App() {
  const [posts, setPosts] = useState([]);

  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((data) => setPosts(data));

  return <p>{posts.length}</p>;
}
```

**What is wrong:** The body runs on every render. `setPosts` causes another render, so `fetch` runs forever.

**Fix:**

```jsx
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((data) => setPosts(data));
}, []);
```

### Bug 5. Hook inside if

```jsx
function App({ show }) {
  if (show) {
    const [count, setCount] = useState(0);
  }
  return <p>Hi</p>;
}
```

**What is wrong:** A hook is inside `if`. Hook order can change between renders. This breaks the rules of hooks.

**Fix:**

```jsx
function App({ show }) {
  const [count, setCount] = useState(0);
  return <p>{show ? count : "Hi"}</p>;
}
```

Call the hook every time. Use the condition only for what you display.

### Bug 6. Missing key, and index used on a changing list

```jsx
{todos.map((todo, index) => (
  <li key={index}>{todo.text}</li>
))}
```

**What is wrong:** If you delete or insert a row, the index of later rows changes. React can reuse the wrong row.

**Fix:** `key={todo.id}` when each todo has an id.

### Bug 7. Class used in JSX

```jsx
<h1 class="title">Hello</h1>
```

**What is wrong:** In JSX the prop is `className`. `class` is a JavaScript keyword.

**Fix:** `<h1 className="title">Hello</h1>`

### Bug 8. Child tries to change props

```jsx
function Card({ title }) {
  title = "New title";
  return <h2>{title}</h2>;
}
```

**What is wrong:** Props are read-only. Assigning `title` does not update the parent, and it is the wrong pattern.

**Fix:** Let the parent own the state and pass a new `title`, or pass an `onChange` function if the child must request a change.

---

## 9. One mini interview you can rehearse

Speak this in about two minutes if they say "Tell me about React."

> React is a JavaScript library for building user interfaces. It is a library, not a full framework, because it focuses on the screen. We build the page from components. A component is a function that returns JSX. JSX looks like HTML, but JavaScript goes inside curly braces.
>
> Data comes in two ways. Props are inputs from the parent, and the child only reads them. State is the component's own memory, created with the `useState` hook. When state changes, React updates the screen. It does this with a Virtual DOM: a copy in memory. React compares the old and new copy and updates only the changed parts.
>
> For a list I use `map` and a stable key. For forms I use controlled inputs and `preventDefault` on submit. For data from a server I call `fetch` or axios inside `useEffect`, so the call runs after the first render and not on every render. For many pages in one HTML file I use React Router. If a value must skip many middle components, I use `useContext` instead of props drilling.

Then stop. Let them ask the next question.

## 10. What to revise the night before

1. Library vs framework, and MPA vs SPA.
2. Props vs state, in one example each.
3. Why `setState` style updates need a new array or object.
4. `onClick={fn}` vs `onClick={fn()}`.
5. Controlled vs uncontrolled.
6. `useEffect` dependency array: `[]` vs `[value]`.
7. GET, POST, PUT, DELETE in one line each.
8. Virtual DOM in three sentences: copy, compare, update.
9. One bug from Section 8, spoken out loud.
10. Task 8 and Task 11 typed once from memory.
