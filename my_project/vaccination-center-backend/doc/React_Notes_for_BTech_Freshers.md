# React Notes

## 0. Small JavaScript you need first

### What is it? (simple words)

React is written in JavaScript. You do not need to master all of JavaScript. You do need the few pieces below. If these feel new, practice them for one evening, then start React.

Think of JavaScript as the language that makes a page do something. HTML is the skeleton. CSS is the paint. JavaScript is the action.

### Syntax

```js
// A variable stores a value
const name = "Asha";
let marks = 80;

// A normal function
function add(a, b) {
  return a + b;
}

// An arrow function. React uses this style a lot.
const addArrow = (a, b) => {
  return a + b;
};

// An array is a list
const fruits = ["apple", "mango", "banana"];

// An object is one thing with many details
const student = {
  name: "Ravi",
  marks: 91,
};

// Read a value
console.log(student.name);

// Add a new array without changing the old one
const moreFruits = [...fruits, "orange"];

// Update an object by making a new object
const updated = { ...student, marks: 95 };
```

`const` means you will not point the name to a new box. You will still update React screen data with special functions later. For now, prefer `const`. Use `let` when a number or text must change inside a small script.

### Example 1: A function and a list

```js
const cities = ["Chennai", "Pune", "Jaipur"];

function greet(city) {
  return "Hello " + city;
}

cities.forEach((city) => {
  console.log(greet(city));
});
```

You should see three hello lines in the browser console or the Node terminal.

### Example 2: An object and a copy

```js
const book = { title: "React Basics", price: 300 };
const newBook = { ...book, price: 250 };

console.log(book.price);    // 300, old object stays the same
console.log(newBook.price); // 250
```

The three dots `...` copy the old values into a new object. React likes new copies when data changes.

### Try yourself

**Task 1:** Make an array `subjects` with 3 subject names. Write an arrow function that adds the word `" subject"` to a name. Print all 3 lines.

**Task 2:** Make an object `laptop` with `brand` and `ram`. Create a new object with the same brand and `ram` changed to `16`. Print both objects.

---

## 1. Multi Page Application vs Single Page Application

### What is it? (simple words)

A **multi page application (MPA)** is a website that loads a **new HTML file** every time you click a menu. The browser asks the server again. The whole screen goes blank for a moment and then the new page comes.

A **single page application (SPA)** loads **one HTML page**. After that, JavaScript swaps the content on the screen. The menu click feels instant. Gmail and many dashboards work like this. React is used to build SPAs.

A page application here means a web app. People also write "multi page app" and "single page app".

### Syntax

There is no special syntax. The difference is how the site behaves.

```text
MPA click:
  browser  --->  server  --->  brand new HTML page

SPA click:
  browser already has the app
  JavaScript changes only the part you see
  server is called only when you need data
```

### Example 1: College website (MPA)

You click "Departments". The address changes to `college.edu/departments.html`. The browser downloads a new page. The header image loads again. That is a multi page site.

### Example 2: Student portal (SPA)

You click "Marks". The address may change to `/marks`, but the browser does not throw away the whole page. React removes the home content and shows the marks content inside the same shell. The top menu stays. That is a single page app.

### Try yourself

**Task 1:** Open any college site and a site like Gmail or YouTube. Click two menu items on each. Write one line on what reloaded.

**Task 2:** A library site has Home, Books, and Contact as three `.html` files. Say if it is MPA or SPA, and why.

---

## 2. What is a JavaScript library?

### What is it? (simple words)

A **library** is ready-made code written by someone else. You call it when **you** want help. You stay in charge.

A **framework** is a full set of rules. The framework calls **your** code at the right time. You fit your work into its structure.

**React is a JavaScript library.** It helps you build the user interface (the screen). It does not include routing, a database, or a server. You add those tools when you need them.

People still say "React framework" in daily talk. In exams, say **library**.

jQuery is another old UI library. Lodash is a helper library. Express is a Node library for servers. React's job is the screen.

### Syntax

You use a library by installing it and importing it.

```js
import { useState } from "react";
```

This line means: "From the React library, I want the `useState` tool."

### Example 1: You are in charge

```jsx
function App() {
  return <h1>Hello React</h1>;
}
```

You decided to show a heading. React's job is to put that heading on the screen. You called React. React did not decide your page title.

### Example 2: Library vs a bigger tool

| Tool | What it is | Simple picture |
| --- | --- | --- |
| React | Library | A power tool you pick up to build the screen |
| React Router | Library | An extra tool only for page links |
| Angular | Framework | A full workshop with strict rooms and rules |

You can build a React screen with no router. A framework usually expects you to follow its full project shape from the start.

### Try yourself

**Task 1:** In one sentence each, define library and framework.

**Task 2:** Your friend says "React stores my MySQL database." Correct that sentence. Say what React actually does.

---

## 3. React introduction and building blocks

### What is it? (simple words)

**React** is a JavaScript library from Meta. You use it to build screens out of small pieces.

A **component** is one piece of the screen. A navbar is a component. A button is a component. A student card is a component. You join pieces the way you join Lego blocks.

React's idea is: **describe the screen, and React updates it when data changes.** You do not usually grab a tag with `document.getElementById` and edit it by hand.

### Building blocks

| Block | Simple meaning |
| --- | --- |
| Component | A reusable piece of UI |
| JSX | HTML-like code written inside JavaScript |
| Props | Data a parent gives to a child. The child reads it. |
| State | Data a component remembers. When it changes, the screen updates. |
| Virtual DOM | A light copy of the page in memory. React uses it to update only what changed. |
| One-way data | Data moves from parent to child. |

Virtual DOM gets a full chapter in Topic 11. Props and state get full chapters later. This table is only the map.

### Syntax

```jsx
function Welcome() {
  return <h1>Welcome to React</h1>;
}
```

Rules you should already notice:

- The component name starts with a **capital letter**: `Welcome`, not `welcome`.
- It **returns** what you want to see.

### Example 1: Page made of blocks

```jsx
function Header() {
  return <h1>Student App</h1>;
}

function Footer() {
  return <p>Copyright 2026</p>;
}

function App() {
  return (
    <div>
      <Header />
      <p>This is the middle of the page.</p>
      <Footer />
    </div>
  );
}
```

`App` is the big block. `Header` and `Footer` are smaller blocks placed inside it.

### Example 2: Why components help

Without components, one file holds the navbar, the list, the footer, and the form. A change in the footer risks breaking the form.

With components, `Footer.js` holds only the footer. You can reuse `Footer` on every screen.

### Try yourself

**Task 1:** Name 4 components you would build for an online food menu (example: `Header`, `FoodCard`).

**Task 2:** Write a `Title` component that returns `<h2>Lab Record</h2>`, and an `App` component that shows `<Title />`.

---

## 4. Modules: import and export

### What is it? (simple words)

A **module** is a JavaScript file that shares some of its code with other files.

- **`export`** means "other files may use this."
- **`import`** means "I want to use that shared code here."

If you do not export a function, other files cannot see it. This keeps each file private except for the parts you choose to share.

There are two styles:

1. **Default export** — the main thing in the file. A file should have only one default export. Import it with any name you like.
2. **Named export** — a specific name. The import name must match. You can have many named exports.

### Syntax

```js
// math.js
export function add(a, b) {
  return a + b;
}

export default function multiply(a, b) {
  return a * b;
}
```

```js
// main.js
import multiply, { add } from "./math";

console.log(add(2, 3));       // 5
console.log(multiply(2, 3));  // 6
```

Notes:

- `./math` means "the file `math.js` in this same folder."
- The default import sits **before** the curly braces.
- Named imports sit **inside** curly braces.

### Example 1: Named exports

```js
// greetings.js
export function sayHi(name) {
  return "Hi " + name;
}

export function sayBye(name) {
  return "Bye " + name;
}
```

```js
// App.js
import { sayHi, sayBye } from "./greetings";

console.log(sayHi("Meera"));
console.log(sayBye("Meera"));
```

### Example 2: Default export of a component

```jsx
// Welcome.js
function Welcome() {
  return <h1>Hello</h1>;
}

export default Welcome;
```

```jsx
// App.js
import Welcome from "./Welcome";

function App() {
  return <Welcome />;
}

export default App;
```

You could write `import HelloBox from "./Welcome"`. Default imports may be renamed. Named imports should keep the real name, unless you rename them with `as`:

```js
import { sayHi as hello } from "./greetings";
```

### Try yourself

**Task 1:** Create `calc.js` with named exports `sub` and `div`. Import both in another file and print `10 - 4` and `10 / 2`.

**Task 2:** Create `Note.js` with a default export component that shows `<p>Read me</p>`. Import it into `App.js` and render it.

---

## 5. What is JSX?

### What is it? (simple words)

**JSX** looks like HTML, but it lives inside JavaScript. React uses a tool (often Babel, or the build tool that comes with Vite) to turn JSX into normal JavaScript function calls. The browser does not understand JSX by itself.

JSX makes the screen easy to read. This:

```jsx
<h1>Hello</h1>
```

is easier to scan than a long `document.createElement` call.

### Syntax

```jsx
function App() {
  const name = "Asha";
  const score = 88;

  return (
    <div>
      <h1 className="title">Hello {name}</h1>
      <p>Score: {score + 2}</p>
    </div>
  );
}
```

JSX rules freshers must remember:

1. Return **one parent**. If you need many tags, wrap them in a `<div>` or a Fragment (`<> ... </>`).
2. Use **`className`**, not `class`.
3. Use **`htmlFor`**, not `for`, on a label.
4. Put JavaScript inside **curly braces** `{ }`.
5. Every tag must close: `<img />`, `<input />`.
6. Style names inside JSX objects use camel case: `fontSize`, not `font-size`.
7. A component tag must start with a capital letter. Small letters are treated as HTML tags (`<div>`, `<p>`).

A comment inside JSX looks like this:

```jsx
{/* this is a JSX comment */}
```

### Example 1: Showing variables

```jsx
function Result() {
  const subject = "Maths";
  const marks = 76;
  const passed = marks >= 40;

  return (
    <div>
      <h2>{subject}</h2>
      <p>Marks: {marks}</p>
      <p>Passed: {passed ? "Yes" : "No"}</p>
    </div>
  );
}
```

`passed ? "Yes" : "No"` means: if `passed` is true, show Yes, otherwise show No.

### Example 2: Fragment, so you do not add an extra div

```jsx
function Info() {
  return (
    <>
      <h3>Lab 1</h3>
      <p>Bring your notebook.</p>
    </>
  );
}
```

`<> </>` is a **Fragment**. It groups tags. It does not create a real box in the HTML page.

This is **wrong** because two parents are returned:

```jsx
return (
  <h3>Lab 1</h3>
  <p>Bring your notebook.</p>
);
```

### Try yourself

**Task 1:** Show `college = "ABCIT"` and `year = 1` inside one component. Use `<h1>` and `<p>`. Use `className` on the heading.

**Task 2:** Return a heading and a paragraph using a Fragment. Then write the same return with a `<div>` wrapper and say which one adds an extra box on the page.

---

## 6. Node.js, npm, and React setup

### What is it? (simple words)

**Node.js** lets you run JavaScript on your computer, outside the browser. React's tools need Node.

**npm** (Node Package Manager) comes with Node. It is the shop for JavaScript packages. A **package** is a folder of ready-made code, like React or Bootstrap.

**npx** runs a package command. You use it to start the "create app" tool.

When you start a React app, a small **development server** opens on your computer. It shows your app at an address like `http://localhost:5173` or `http://localhost:3000`. This server is only for coding. It is not your final website host, and it is not a database server.

**`package.json`** is the project ID card. It stores the project name and the command scripts.

**`node_modules`** is the big folder of downloaded packages. Do not edit it. Do not panic about its size.

### Node vs npm

| | Node.js | npm |
| --- | --- | --- |
| What | A JavaScript runner | A package manager |
| You use it to | Run tools and JS files | Download libraries and run scripts |
| Check | `node -v` | `npm -v` |

### npm install vs npm start

| Command | What it does |
| --- | --- |
| `npm install` | Reads `package.json` and downloads packages into `node_modules`. Run this when you first get a project, or after you add a library. |
| `npm start` | Runs the `"start"` script from `package.json`. In older Create React App projects, this opens the dev server. |
| `npm run dev` | Same idea in Vite projects. The script name is `dev`, not `start`. |

`npm install react-router-dom` means "download this one new library and remember it in `package.json`."

`npm install` with no name means "download everything this project already listed."

### Syntax: create the app

Install Node.js LTS from [https://nodejs.org](https://nodejs.org). Then open a terminal.

**Vite (use this on your own machine):**

```bash
node -v
npm -v
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

**Create React App (many college labs still show this):**

```bash
npx create-react-app my-app
cd my-app
npm start
```

Create React App is old now. If the lab manual says `npm start` and `src/index.js`, they mean Create React App. If you see `src/main.jsx` and `npm run dev`, you are on Vite. The React ideas in the rest of these notes are the same.

A start script inside `package.json` looks like this:

```json
{
  "scripts": {
    "start": "react-scripts start",
    "dev": "vite"
  }
}
```

Your file will have one of these styles, not always both.

### Example 1: Check that Node and npm exist

```bash
node -v
npm -v
```

You should see version numbers, for example `v20.x.x` and `10.x.x`. If the terminal says the command is not found, install Node.js and open a new terminal.

### Example 2: Start and stop

```bash
cd my-app
npm install
npm run dev
```

The terminal prints a local URL. Open it in the browser. You should see the starter React page. Press `Ctrl + C` in the terminal to stop the server.

After a teammate pulls new code, run `npm install` if they added a library. `npm start` or `npm run dev` will fail if the package is missing.

### Try yourself

**Task 1:** Run `node -v` and `npm -v`. Write down both versions.

**Task 2:** Create an app named `student-app`. Start it. Change the heading text to `Student App`. Save the file and confirm the browser updates.

---

## 7. First application and what a component is

### What is it? (simple words)

The first app is the starter project plus your first change. A **component** is a function (or a class) that returns UI.

The main component is usually called `App`. Smaller components sit inside `App`.

When you save a file, the dev server refreshes the page for you. This is called hot reload. You often do not need to press the browser refresh button.

### Syntax

Vite's `src/main.jsx`:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

Create React App's `src/index.js` is the same idea:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

`document.getElementById("root")` finds the empty box in `index.html`. React draws the whole app inside that box.

```html
<div id="root"></div>
```

`StrictMode` is a helper for development. It does not change what the user sees in the final build. In development it may run some functions twice to help you find mistakes.

### Example 1: Change the starter screen

```jsx
function App() {
  return (
    <div>
      <h1>My First React App</h1>
      <p>I ran npm and opened localhost.</p>
    </div>
  );
}

export default App;
```

### Example 2: Split one piece into a component

```jsx
function WelcomeMessage() {
  return <h2>Good morning, class</h2>;
}

function App() {
  return (
    <div>
      <h1>My First React App</h1>
      <WelcomeMessage />
    </div>
  );
}

export default App;
```

`<WelcomeMessage />` means "put that component here."

### Try yourself

**Task 1:** In `App`, show your name in an `<h1>` and your department in a `<p>`.

**Task 2:** Move the department line into a component named `Department`. Render it under the heading.

---

## 8. Steps to create a function component

### What is it? (simple words)

A **function component** is a JavaScript function whose name starts with a capital letter and which returns JSX.

This is the normal way to write React today.

### Syntax

Do these steps every time:

1. Create a file, for example `src/StudentCard.js` (or `.jsx`).
2. Write a function with a capital name.
3. Return JSX.
4. Export the function.
5. Import it where you want to show it.
6. Render it like an HTML tag.

```jsx
// 1 to 4 live in StudentCard.js
function StudentCard() {
  return <p>Student card</p>;
}

export default StudentCard;
```

```jsx
// 5 and 6 live in App.js
import StudentCard from "./StudentCard";

function App() {
  return <StudentCard />;
}
```

You can also export on the same line:

```jsx
export default function StudentCard() {
  return <p>Student card</p>;
}
```

### Example 1: A notice component

```jsx
// Notice.js
export default function Notice() {
  return (
    <div>
      <h3>Notice</h3>
      <p>Labs start at 9 AM.</p>
    </div>
  );
}
```

```jsx
// App.js
import Notice from "./Notice";

export default function App() {
  return (
    <div>
      <h1>Department Board</h1>
      <Notice />
    </div>
  );
}
```

### Example 2: Two components in the parent

```jsx
function Morning() {
  return <p>Morning batch: 8 AM</p>;
}

function Evening() {
  return <p>Evening batch: 5 PM</p>;
}

export default function App() {
  return (
    <div>
      <h1>Batches</h1>
      <Morning />
      <Evening />
    </div>
  );
}
```

Small components can live in the same file while you practice. When a component grows, give it its own file.

### Try yourself

**Task 1:** Create `LabTiming.js` that shows one sentence about Friday's lab. Use it inside `App`.

**Task 2:** Create two components, `BusRoute` and `CanteenMenu`. Show both inside `App`.

---

## 9. React directory structure

### What is it? (simple words)

The folder structure is the map of the project. You edit files in `src`. You almost never edit `node_modules`.

### Syntax

**Vite project:**

```text
my-app/
  node_modules/        downloaded libraries
  public/              static files like a favicon
  src/
    assets/            images used by components
    App.jsx            main component
    App.css            styles for App
    main.jsx           start file. Renders <App />
    index.css          styles for the whole page
  index.html           the one HTML page. It has <div id="root">
  package.json         name, scripts, dependency list
  package-lock.json    exact versions npm installed
```

**Create React App project:**

```text
my-app/
  public/
    index.html
  src/
    index.js           start file
    App.js
    App.css
    index.css
  package.json
```

| File or folder | Simple job |
| --- | --- |
| `index.html` | Holds `<div id="root"></div>` |
| `main.jsx` or `index.js` | Tells React to draw `App` inside `root` |
| `App.jsx` or `App.js` | Your main screen |
| `package.json` | Lists libraries and scripts |
| `node_modules` | The actual downloaded library files |

`.js` and `.jsx` both work for React files. Vite starters use `.jsx`. Many college notes use `.js`. Pick one style and stay with it.

### Example 1: Where a new component goes

```text
src/
  App.jsx
  components/
    Header.jsx
    Footer.jsx
```

Putting shared pieces in `src/components` keeps `App.jsx` shorter. For a tiny lab, a flat `src` folder is also fine.

### Example 2: What you open for a common task

| You want to | Open this |
| --- | --- |
| Change the first screen | `src/App.jsx` |
| See how the app starts | `src/main.jsx` or `src/index.js` |
| Change the empty page shell | `index.html` |
| Add a library script command | `package.json` |

### Try yourself

**Task 1:** Draw your project tree up to 2 levels. Mark the file you edit to change the heading.

**Task 2:** Create `src/components/Header.jsx` and import it in `App` using the path `./components/Header`.

---

## 10. How a React app runs (execution flow)

### What is it? (simple words)

Execution flow means the order of work from the moment you open the site to the moment you see the screen.

```text
index.html
   has an empty <div id="root">
        |
        v
main.jsx or index.js
   finds that div
   renders <App />
        |
        v
App.jsx
   returns JSX
   may render child components
        |
        v
React turns JSX into real HTML inside #root
```

Child components run as part of the parent render. If `App` returns `<Header />`, React calls `Header` while drawing `App`.

### Syntax

The important line is:

```jsx
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

Read it as three steps:

1. Find the `root` div.
2. Create a React root on it.
3. Render `App` into it.

### Example 1: A straight line of calls

```jsx
function Badge() {
  return <span>CSE</span>;
}

function Header() {
  return (
    <h1>
      Student <Badge />
    </h1>
  );
}

export default function App() {
  return <Header />;
}
```

Order of work:

1. `main.jsx` renders `App`.
2. `App` asks for `Header`.
3. `Header` asks for `Badge`.
4. React paints `Student CSE` on the page.

### Example 2: What happens when data changes

```jsx
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count {count}
    </button>
  );
}
```

You will learn `useState` fully in Topic 15. The flow is:

1. First render shows `Count 0`.
2. You click.
3. `count` becomes `1`.
4. React renders this component again.
5. The button text becomes `Count 1`.

React does not rebuild the whole browser page from scratch. Topic 11 explains that part.

### Try yourself

**Task 1:** Add `console.log("App")` inside `App` and `console.log("Header")` inside `Header`. Reload and write which log appears when. Remember `StrictMode` may print them twice in development.

**Task 2:** Draw the flow for `App -> Card -> Price` in four numbered steps, starting from `index.html`.

---

## 11. Virtual DOM

### What is it? (simple words)

The **DOM** (Document Object Model) is the live page the browser shows. Changing the real DOM again and again is slow if you do it by hand for every small update.

The **Virtual DOM** is a light JavaScript copy of that page. It is not on the screen. It lives in memory.

When state changes, React does this:

1. Builds a new Virtual DOM for the new screen.
2. Compares it with the previous Virtual DOM.
3. Finds the small differences.
4. Updates only those parts in the real DOM.

That compare step is called **reconciliation**. You can tell the examiner this word. In simple speech: "React checks what changed, then touches only those pieces."

You do not update the Virtual DOM yourself. You update state. React does the rest.

### Syntax

There is no special syntax to "turn on" the Virtual DOM. It is how React works.

```jsx
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("Hello");

  return (
    <div>
      <h1>{text}</h1>
      <button onClick={() => setText("Welcome")}>Change</button>
    </div>
  );
}
```

On the click, React sees that the `<h1>` text changed and the `<button>` did not. It updates the heading text in the real DOM.

### Example 1: Real DOM vs Virtual DOM

| | Real DOM | Virtual DOM |
| --- | --- | --- |
| Where | In the browser, on screen | In memory, as JavaScript objects |
| Who updates it | The browser | React updates it, then patches the real DOM |
| Your job | Do not edit it by hand in a React app | Do not touch it. Change state instead. |

### Example 2: A list where one line changes

You have 100 student names on the screen. One mark changes. React's compare step aims to update that one row, not destroy all 100 rows and create them again from zero. This is the practical benefit.

Doing this yourself with the real DOM would mean finding the exact tag and editing it. React does that bookkeeping.

### Try yourself

**Task 1:** Explain Virtual DOM to a friend in 3 short sentences. Use the words copy, compare, and update.

**Task 2:** A page has a title and a counter. The counter goes from 1 to 2. Which part should change in the real DOM? Which part can stay?

---

## 12. Working with CSS

### What is it? (simple words)

CSS in React is still normal CSS. Only the way you attach it changes.

Three beginner ways:

1. **A CSS file** imported by the component. This is the usual way.
2. **Inline style** with a JavaScript object. Useful for a value that changes with data.
3. **Global CSS** in `index.css` for the whole app, like body font.

Class names in JSX must be `className`.

### Syntax

```jsx
import "./App.css";

export default function App() {
  return <h1 className="title">Hello</h1>;
}
```

```css
/* App.css */
.title {
  color: navy;
  font-size: 32px;
}
```

Inline style:

```jsx
<h1 style={{ color: "navy", fontSize: "32px" }}>Hello</h1>
```

The outer `{ }` enters JavaScript. The inner `{ }` is the style object. That is why you see `style={{ }}`.

CSS file uses `font-size`. The style object uses `fontSize`.

### Example 1: A CSS file

```css
/* StudentCard.css */
.card {
  border: 1px solid #ccc;
  padding: 12px;
  border-radius: 8px;
  width: 220px;
}

.name {
  color: darkgreen;
}
```

```jsx
import "./StudentCard.css";

export default function StudentCard() {
  return (
    <div className="card">
      <h3 className="name">Asha</h3>
      <p>CSE</p>
    </div>
  );
}
```

### Example 2: Inline style from a variable

```jsx
export default function Marks() {
  const marks = 35;
  const color = marks >= 40 ? "green" : "crimson";

  return <p style={{ color: color, fontWeight: "bold" }}>Marks: {marks}</p>;
}
```

If marks are below 40, the text is red. Otherwise it is green.

### Try yourself

**Task 1:** Make a class `.heading` that sets color to teal and center alignment. Use it on an `<h1>`.

**Task 2:** Show the word `Present` in green or `Absent` in red using an inline style and a `isPresent` variable.

---

## 13. Working with Bootstrap

### What is it? (simple words)

**Bootstrap** is a CSS library. It gives you ready-made classes for buttons, grids, cards, and navbars. You use those class names. You do not write all the CSS yourself.

In React, install Bootstrap with npm and import its CSS once. Use `className`, not `class`.

### Syntax

```bash
npm install bootstrap
```

```jsx
// main.jsx or index.js, one time for the whole app
import "bootstrap/dist/css/bootstrap.min.css";
```

```jsx
<button className="btn btn-primary">Save</button>
```

Useful classes to start:

| Class | What you see |
| --- | --- |
| `container` | Centered page width |
| `row` and `col` | A row with columns |
| `btn btn-primary` | Blue button |
| `btn btn-danger` | Red button |
| `card` | A boxed card |
| `alert alert-warning` | A warning strip |
| `mt-3` | Margin on top |
| `text-center` | Centered text |

### Example 1: A button and an alert

```jsx
export default function App() {
  return (
    <div className="container mt-3">
      <div className="alert alert-info">Lab reports are due Friday.</div>
      <button className="btn btn-primary">Download</button>
    </div>
  );
}
```

Remember to import Bootstrap CSS in the start file, or these classes do nothing.

### Example 2: A card in a grid

```jsx
export default function App() {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Data Structures</h5>
              <p className="card-text">Monday, 10 AM</p>
              <button className="btn btn-success">Join</button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">DBMS</h5>
              <p className="card-text">Tuesday, 2 PM</p>
              <button className="btn btn-success">Join</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

`col-md-4` means this column takes 4 of 12 parts on a medium screen. Two cards sit side by side on a laptop and stack on a phone.

### Try yourself

**Task 1:** Show a red Bootstrap button with the text `Delete` and a yellow warning alert above it.

**Task 2:** Build one Bootstrap card for a book with a title, a price, and a primary button `Buy`.

---

## 14. Props (reusable components)

### What is it? (simple words)

**Props** means properties. They are inputs to a component. The parent sends them. The child receives them and shows them.

A component becomes reusable when the changing parts come in as props. One `StudentCard` can show many students.

Props are **read-only**. Do not change `props` inside the child. Data flows **one way**: parent to child.

### Syntax

```jsx
function Hello(props) {
  return <h1>Hello {props.name}</h1>;
}

function App() {
  return <Hello name="Asha" />;
}
```

You can unpack props. This is called destructuring. It is easier to read.

```jsx
function Hello({ name }) {
  return <h1>Hello {name}</h1>;
}
```

A special prop named `children` holds whatever you write **between** the opening and closing tags.

```jsx
function Box({ children }) {
  return <div className="card">{children}</div>;
}

<Box>
  <p>I am inside the box.</p>
</Box>
```

### Example 1: One component, two students

```jsx
function Student(props) {
  return (
    <p>
      {props.name} studies {props.dept}
    </p>
  );
}

export default function App() {
  return (
    <div>
      <Student name="Asha" dept="CSE" />
      <Student name="Ravi" dept="ECE" />
    </div>
  );
}
```

Same component. Different props. Two lines on the screen.

### Example 2: A reusable card

```jsx
function CourseCard({ title, hours }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{hours} hours</p>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <CourseCard title="React" hours={40} />
      <CourseCard title="DBMS" hours={35} />
    </div>
  );
}
```

`hours={40}` passes a **number**. `title="React"` passes a **string**. Quotes without curly braces are always strings. Numbers, variables, and objects need `{ }`.

### Try yourself

**Task 1:** Build `Greeting` with a `name` prop. Render it 3 times for 3 different names.

**Task 2:** Build `Product` with `name` and `price`. Show two products: Pen at 10 and Book at 120. Pass price as a number.

---

## 15. State and useState()

### What is it? (simple words)

**State** is the memory of a component. When memory changes, React draws the component again.

Props come from outside. State lives inside.

`useState` is the hook that creates that memory.

```jsx
const [count, setCount] = useState(0);
```

Read it like this:

- `count` is the current value.
- `setCount` is the only function you should use to change it.
- `0` is the starting value.

If you write `count = 1`, React will not update the screen. Always use the setter.

After you call the setter, the new value is ready on the **next** render. Do not expect the new number on the very next line.

### Syntax

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  return (
    <div>
      <p>{count}</p>
      <button onClick={increase}>Plus</button>
    </div>
  );
}
```

You can store a number, text, a true/false, an array, or an object. Topic 18 goes through each type.

### Example 1: A counter

```jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(count - 1)}>Sub</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
```

### Example 2: Show and hide

```jsx
import { useState } from "react";

export default function Notice() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"}
      </button>
      {open && <p>Internal exam is on Monday.</p>}
    </div>
  );
}
```

`open` is `true` or `false`. `!open` flips it. `{open && <p>...</p>}` shows the paragraph only when `open` is true. Topic 21 explains this pattern fully.

### Try yourself

**Task 1:** Start a score at 0. Add buttons for `+2` and `Reset`.

**Task 2:** Store a boolean `liked`. A button should switch the text between `Like` and `Liked`.

---

## 16. Class component vs function component

### What is it? (simple words)

React has two ways to create a component.

| | Function component | Class component |
| --- | --- | --- |
| Looks like | A function | A class that extends `React.Component` |
| State | `useState` | `this.state` and `this.setState` |
| Props | function argument | `this.props` |
| Extra code | Less | constructor, `render`, `this` |
| Used today | Yes, this is the normal way | Old projects and some exam questions |

New code should use function components. Learn class components so you can read old code and answer lab questions.

Hooks (Topic 17) work in function components. Class components use lifecycle methods like `componentDidMount` instead. You do not need those methods if you use function components and `useEffect`.

### Syntax

Function:

```jsx
function Hello({ name }) {
  return <h1>Hello {name}</h1>;
}
```

Class:

```jsx
import React from "react";

class Hello extends React.Component {
  render() {
    return <h1>Hello {this.props.name}</h1>;
  }
}
```

### Example 1: Same greeting both ways

```jsx
function WelcomeFn({ name }) {
  return <h1>Hello {name}</h1>;
}

class WelcomeClass extends React.Component {
  render() {
    return <h1>Hello {this.props.name}</h1>;
  }
}
```

Both show a heading. The function version is shorter.

### Example 2: Counter both ways

```jsx
import { useState } from "react";
import React from "react";

function CounterFn() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>Fn: {count}</button>
  );
}

class CounterClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <button
        onClick={() => this.setState({ count: this.state.count + 1 })}
      >
        Class: {this.state.count}
      </button>
    );
  }
}
```

`constructor` sets the first state. `super(props)` is required in a React class constructor. `this.setState` asks React to update and render again.

### Try yourself

**Task 1:** Write a function component and a class component that both show `BTech First Year`.

**Task 2:** Convert this idea to a class component: state `marks` starts at `50`, and a button sets it to `100`. Also write the function version beside it.

---

## 17. What is a hook? Which hooks are common?

### What is it? (simple words)

A **hook** is a special function whose name starts with **`use`**. Hooks let a function component do more than return JSX. They add memory, side work (like an API call), shared data, and a way to point at a real input.

React calls them hooks because they hook extra features into a function component.

### Hooks you should know by name

| Hook | Simple job | In these notes |
| --- | --- | --- |
| `useState` | Remember data | Topics 15 and 18 |
| `useEffect` | Do work after render (API call, timer) | Topic 24 |
| `useContext` | Read shared data without passing props through every level | Topic 23 |
| `useRef` | Point at a DOM node, or keep a value that should not redraw the screen | Topic 27 |
| `useReducer` | State when updates are many related actions | Later, optional |
| `useMemo` | Remember a slow calculated value | Later, optional |
| `useCallback` | Remember a function | Later, optional |

`useReducer`, `useMemo`, and `useCallback` are real hooks. You do not need them to build your first apps. Know their names for quizzes.

### Rules of hooks

1. Call hooks at the **top** of a component, not inside `if`, `for`, or a nested function.
2. Call hooks only from **React functions** (components or your own custom hooks), not from a random helper.
3. The order of hook calls must stay the same on every render. That is why rule 1 exists.

```jsx
// Good
function Good() {
  const [n, setN] = useState(0);
  return <p>{n}</p>;
}

// Bad: hook is inside if
function Bad({ show }) {
  if (show) {
    const [n, setN] = useState(0);
  }
  return <p>Hi</p>;
}
```

### Syntax

```jsx
import { useState, useEffect } from "react";
```

Import only the hooks you use.

### Example 1: Two hooks in one component

```jsx
import { useEffect, useState } from "react";

export default function ClockNote() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("Seconds changed to", seconds);
  }, [seconds]);

  return (
    <button onClick={() => setSeconds(seconds + 1)}>
      Seconds {seconds}
    </button>
  );
}
```

`useState` remembers the number. `useEffect` runs after render when `seconds` changes.

### Example 2: Pick the hook

| Need | Hook |
| --- | --- |
| Remember the text in a search box | `useState` |
| Load students when the page opens | `useEffect` |
| Share the logged-in user with many deep components | `useContext` |
| Read an input without storing each keystroke in state | `useRef` |

### Try yourself

**Task 1:** List the 4 hooks from the first table and write one job each, in your own words.

**Task 2:** A classmate put `useState` inside an `if (isLogin)` block. Say which rule broke and move the hook to the top in a short correct version.

---

## 18. useState() with different data

### What is it? (simple words)

`useState` can hold any data: number, string, boolean, array, object, or an array of objects.

The rule that saves you from bugs:

**Do not edit the old array or object directly. Give `set` function a new array or a new object.**

```jsx
items.push("pen");      // wrong for React state
setItems([...items, "pen"]); // right
```

The three dots copy the old values. Then you add the change on top.

### Syntax

```jsx
const [count, setCount] = useState(0);
const [name, setName] = useState("");
const [items, setItems] = useState([]);
const [student, setStudent] = useState({ name: "Asha", marks: 80 });
const [list, setList] = useState([{ id: 1, name: "Asha" }]);
```

Update an object:

```jsx
setStudent({ ...student, marks: 90 });
```

Update an array of objects by id:

```jsx
setList(
  list.map((person) =>
    person.id === 1 ? { ...person, name: "Asha K" } : person
  )
);
```

### Example 1: Number and string

```jsx
import { useState } from "react";

export default function Profile() {
  const [name, setName] = useState("Asha");
  const [age, setAge] = useState(18);

  return (
    <div>
      <p>
        {name} is {age}
      </p>
      <button onClick={() => setName("Ravi")}>Change name</button>
      <button onClick={() => setAge(age + 1)}>Birthday</button>
    </div>
  );
}
```

### Example 2: Array, object, and array of objects

```jsx
import { useState } from "react";

export default function ClassRoom() {
  const [subjects, setSubjects] = useState(["Maths", "Physics"]);
  const [monitor, setMonitor] = useState({ name: "Meera", roll: 12 });
  const [students, setStudents] = useState([
    { id: 1, name: "Asha" },
    { id: 2, name: "Ravi" },
  ]);

  function addSubject() {
    setSubjects([...subjects, "Chemistry"]);
  }

  function changeRoll() {
    setMonitor({ ...monitor, roll: 15 });
  }

  function addStudent() {
    const next = { id: students.length + 1, name: "Kiran" };
    setStudents([...students, next]);
  }

  return (
    <div>
      <p>Subjects: {subjects.join(", ")}</p>
      <button onClick={addSubject}>Add subject</button>

      <p>
        Monitor: {monitor.name} ({monitor.roll})
      </p>
      <button onClick={changeRoll}>Change roll</button>

      <ul>
        {students.map((student) => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>
      <button onClick={addStudent}>Add student</button>
    </div>
  );
}
```

`join(", ")` turns an array of strings into one string. `map` is explained in the next topic. `key` helps React tell the rows apart.

### Try yourself

**Task 1:** Store a string `city` starting as `"Pune"`. A button sets it to `"Chennai"`. Store a number `pin` starting at `411001`. Another button adds `1` to it.

**Task 2:** Start with an empty todo array. A button adds `"Submit lab"`. Store one object `faculty` with `name` and `subject`, and a button that changes only the subject. Do not use `push` on state.

---

## 19. Render lists with map()

### What is it? (simple words)

`map()` walks through an array and builds a new array. In React, you use it to turn data into a list of tags.

```jsx
items.map((item) => <li key={item}>{item}</li>)
```

Each item needs a **`key`**. The key tells React which row is which when the list changes. Use a stable id from the data. Use the array index only if the list never reorders, never inserts in the middle, and never deletes.

`key` is not a normal prop. You do not read `props.key` inside the child.

### Syntax

```jsx
const fruits = ["apple", "mango"];

<ul>
  {fruits.map((fruit) => (
    <li key={fruit}>{fruit}</li>
  ))}
</ul>
```

Parentheses after `=>` let you return JSX on multiple lines without writing `return`.

```jsx
students.map((student) => {
  return <li key={student.id}>{student.name}</li>;
});
```

Both forms are correct.

### Example 1: A simple array

```jsx
export default function Fruits() {
  const fruits = ["Apple", "Mango", "Banana"];

  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}
```

### Example 2: An array of objects

```jsx
function StudentRow({ name, marks }) {
  return (
    <p>
      {name}: {marks}
    </p>
  );
}

export default function MarksList() {
  const students = [
    { id: 1, name: "Asha", marks: 91 },
    { id: 2, name: "Ravi", marks: 76 },
    { id: 3, name: "Meera", marks: 88 },
  ];

  return (
    <div>
      {students.map((student) => (
        <StudentRow
          key={student.id}
          name={student.name}
          marks={student.marks}
        />
      ))}
    </div>
  );
}
```

Put `key` on the element you return from `map`. Here that element is `StudentRow`.

### Try yourself

**Task 1:** Show an array of 4 city names as a `<ul>`. Give each `<li>` a key.

**Task 2:** Show an array of 3 books (`id`, `title`, `price`) using `map`. Print title and price. Use `id` as the key.

---

## 20. Events: onClick and onChange

### What is it? (simple words)

An **event** is something the user does: a click, typing, a submit.

HTML uses lowercase names like `onclick`. React uses camel case: **`onClick`**, **`onChange`**, **`onSubmit`**.

Pass a **function**. Do not call the function while you pass it.

```jsx
<button onClick={sayHi}>Hi</button>      // right: runs on click
<button onClick={sayHi()}>Hi</button>    // wrong: runs immediately during render
```

If the handler needs an argument, wrap it:

```jsx
<button onClick={() => sayHi("Asha")}>Hi</button>
```

`onChange` on an input runs when the value changes. `event.target.value` is the text currently in the box. People often name the event `e`.

### Syntax

```jsx
function handleClick() {
  console.log("clicked");
}

function handleChange(e) {
  console.log(e.target.value);
}

<button onClick={handleClick}>Click</button>
<input onChange={handleChange} />
```

### Example 1: onClick

```jsx
import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  function addLike() {
    setLikes(likes + 1);
  }

  return <button onClick={addLike}>Likes {likes}</button>;
}
```

### Example 2: onChange

```jsx
import { useState } from "react";

export default function SearchBox() {
  const [word, setWord] = useState("");

  function handleChange(e) {
    setWord(e.target.value);
  }

  return (
    <div>
      <input value={word} onChange={handleChange} placeholder="Type a name" />
      <p>You typed: {word}</p>
    </div>
  );
}
```

`value={word}` plus `onChange` makes a **controlled** input. The React state is the source of truth. Topic 27 names this fully.

### Try yourself

**Task 1:** A button `Greet` should show an alert `Welcome` using `onClick`. Write it so the alert does not run before the click.

**Task 2:** An input should mirror the typed text into a paragraph below it, using `onChange` and `useState`.

---

## 21. Conditional rendering

### What is it? (simple words)

**Conditional rendering** means you choose what to show based on data. Example: if the user is logged in, show the name. If not, show a login button.

Three easy ways:

1. `if` before the `return`
2. Ternary: `condition ? yes : no`
3. And operator: `condition && <Tag />` when you either show something or show nothing

### Syntax

```jsx
if (isLogin) {
  return <h1>Welcome</h1>;
}
return <h1>Please login</h1>;
```

```jsx
<p>{marks >= 40 ? "Pass" : "Fail"}</p>
```

```jsx
{error && <p>{error}</p>}
```

Do not use `&&` with a number that can be `0`. React will print `0` on the screen. Prefer a ternary when the condition is a number.

### Example 1: Login text with a ternary

```jsx
import { useState } from "react";

export default function LoginPanel() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div>
      {isLogin ? <h2>Welcome back</h2> : <h2>Please login</h2>}
      <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Logout" : "Login"}
      </button>
    </div>
  );
}
```

### Example 2: if / else and &&

```jsx
function Result({ marks }) {
  if (marks < 0) {
    return <p>Marks cannot be negative</p>;
  }

  return (
    <div>
      <p>{marks >= 40 ? "Pass" : "Fail"}</p>
      {marks < 40 && <p>Please meet the faculty.</p>}
    </div>
  );
}
```

If marks are negative, the function returns early. The rest does not run. If marks are below 40, the extra warning line appears.

### Try yourself

**Task 1:** A variable `isDark` switches the heading text between `Dark mode` and `Light mode` with a ternary and a button.

**Task 2:** If `items.length === 0`, show `Cart is empty`. Otherwise show `Items: ` plus the length. Use `if` before `return` for one version, or a ternary inside JSX.

---

## 22. Form handling: onSubmit

### What is it? (simple words)

A form groups inputs and a submit button. In React you usually:

1. Keep each field in state.
2. Listen to `onChange`.
3. Listen to `onSubmit` on the `<form>`, not only `onClick` on the button.
4. Call `event.preventDefault()` so the browser does not reload the page.

A reload would wipe React state. That is why `preventDefault` matters.

### Syntax

```jsx
function handleSubmit(e) {
  e.preventDefault();
  console.log("form sent");
}

<form onSubmit={handleSubmit}>
  <input />
  <button type="submit">Send</button>
</form>
```

`type="submit"` inside a form runs `onSubmit`. `type="button"` does not submit the form.

### Example 1: One text field

```jsx
import { useState } from "react";

export default function NameForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("Hello " + name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
      />
      <button type="submit">Greet</button>
      <p>{message}</p>
    </form>
  );
}
```

### Example 2: Two fields

```jsx
import { useState } from "react";

export default function CourseForm() {
  const [title, setTitle] = useState("");
  const [hours, setHours] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(title + " has " + hours + " hours");
    setTitle("");
    setHours("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Course"
      />
      <input
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        placeholder="Hours"
      />
      <button type="submit">Save</button>
    </form>
  );
}
```

Clearing the state after submit empties the boxes because the inputs are controlled by state.

### Try yourself

**Task 1:** Build a form with one email field. On submit, prevent the reload and show `Submitted: ` plus the email under the form.

**Task 2:** Build a form with `branch` and `year`. On submit, show both values in one sentence and then clear the boxes.

---

## 23. Props drilling, lifting state, and useContext()

### What is it? (simple words)

**Props drilling** means you pass a prop through components that do not use it, only so a deeper child can use it.

```text
App (has user)
  -> Page (does not care, but passes user)
    -> Sidebar (does not care, but passes user)
      -> Profile (finally shows user)
```

`Page` and `Sidebar` are only messengers. That gets messy when many values travel through many levels.

**Lifting state up** is a different idea. Two sibling components need the same data, so you keep that data in their closest parent and pass it down. Use this when the chain is short.

**Context** is a shared box. A provider puts a value in the box. Any child below can read it with `useContext`, without the middle components forwarding props. Use context when many distant components need the same data, such as the logged-in user or the theme.

Context is not a replacement for every prop. If a parent talks only to its direct child, a normal prop is clearer.

### Syntax

```jsx
import { createContext, useContext, useState } from "react";

const UserContext = createContext();

function App() {
  const [user, setUser] = useState("Asha");

  return (
    <UserContext.Provider value={user}>
      <Page />
    </UserContext.Provider>
  );
}

function Profile() {
  const user = useContext(UserContext);
  return <p>{user}</p>;
}
```

Any component between `Provider` and `Profile` can also call `useContext(UserContext)`.

### Example 1: Props drilling

```jsx
function App() {
  const user = "Asha";
  return <Page user={user} />;
}

function Page({ user }) {
  return <Sidebar user={user} />;
}

function Sidebar({ user }) {
  return <Profile user={user} />;
}

function Profile({ user }) {
  return <h2>Hello {user}</h2>;
}
```

`Page` and `Sidebar` do not display `user`. They only pass it on. That is props drilling.

### Example 2: Same screen with context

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

`Page` and `Sidebar` stay simple. `Profile` reads the shared value.

**Lifting state, short pattern** (siblings, not deep drilling):

```jsx
import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  return (
    <div>
      <SearchBox query={query} setQuery={setQuery} />
      <Result query={query} />
    </div>
  );
}
```

The search text lives in `App` because both the box and the result need it. That is lifting state up.

### Try yourself

**Task 1:** Pass a `theme` string `"dark"` from `App` to `Layout` to `Panel` to `Button`, and show it only in `Button`. This is the drilling version.

**Task 2:** Solve the same UI with `createContext` and `useContext`. Middle components should not take a `theme` prop.

---

## 24. useEffect()

### What is it? (simple words)

Rendering should be pure: given the same state, it returns the same JSX. An API call, a timer, or writing to `localStorage` is a **side effect**. It talks to the outside world.

`useEffect` runs that extra work **after** React paints the screen.

```jsx
useEffect(() => {
  // work
}, []);
```

The array at the end is the **dependency list**. It decides when the effect runs again.

| Dependency list | When the effect runs |
| --- | --- |
| `[]` | Once, after the first render |
| `[count]` | After the first render, and again whenever `count` changes |
| no array | After every render. Easy to create an infinite loop. Avoid this while you are new. |

If your effect starts a timer or a subscription, return a cleanup function. React runs it before the next effect and when the component goes away.

In `StrictMode` during development, React may run the effect twice on purpose. A cleanup function keeps that safe.

### Syntax

```jsx
import { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return <p>{seconds}</p>;
}
```

`setSeconds((prev) => prev + 1)` uses the latest value. This is safer inside timers than `setSeconds(seconds + 1)`.

### Example 1: Run once

```jsx
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    console.log("App opened");
  }, []);

  return <h1>Home</h1>;
}
```

The empty array means "do not run again just because the screen redrew."

### Example 2: Run when a value changes

```jsx
import { useEffect, useState } from "react";

export default function Watch() {
  const [name, setName] = useState("");

  useEffect(() => {
    document.title = name ? "Hello " + name : "Student App";
  }, [name]);

  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Your name"
    />
  );
}
```

Each change to `name` updates the browser tab title.

### Try yourself

**Task 1:** Log `"Component loaded"` once when a component first appears. Use an empty dependency array.

**Task 2:** Store a number `count`. Whenever `count` changes, log the new value. A button should increase `count`. Do not put `useEffect` inside the click handler.

---

## 25. API basics and API calls with fetch and axios

### What is it? (simple words)

An **API** (Application Programming Interface) is a way for two programs to talk. Your React app asks. The server answers, often in **JSON**.

JSON looks like a JavaScript object, but it is text on the wire:

```json
{ "id": 1, "title": "Lab record" }
```

Think of the API as a waiter. Your screen is the customer. The database is the kitchen. The waiter carries the order and the food. Your React app should not open the database directly.

Common request types:

| Word | Simple meaning |
| --- | --- |
| GET | Read data |
| POST | Create new data |
| PUT | Replace or update data |
| DELETE | Remove data |

Call the API inside `useEffect` when you want data as the page opens. Do not call `fetch` directly in the component body. That would run on every render and can loop forever.

**`fetch`** is built into the browser. **axios** is a library with a shorter style. You install axios. You do not install fetch.

While you wait, show a loading line. If the call fails, show an error line.

A good free practice API is `https://jsonplaceholder.typicode.com`.

### Syntax

```bash
npm install axios
```

```jsx
import axios from "axios";

// fetch
const response = await fetch(url);
const data = await response.json();

// axios
const res = await axios.get(url);
const data = res.data;

await axios.post(url, { title: "New" });
await axios.put(url + "/1", { title: "Updated" });
await axios.delete(url + "/1");
```

`async` and `await` mean "wait for this promise, but do not freeze the whole page." Use them inside a function you call from `useEffect`.

### Example 1: GET with fetch

```jsx
import { useEffect, useState } from "react";

export default function PostList() {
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

`?_limit=5` asks this practice API for only 5 posts.

### Example 2: axios GET, POST, PUT, and DELETE

```jsx
import { useEffect, useState } from "react";
import axios from "axios";

const url = "https://jsonplaceholder.typicode.com/posts";

export default function PostTools() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    axios
      .get(url + "?_limit=5")
      .then((res) => setPosts(res.data))
      .catch(() => alert("Load failed"));
  }, []);

  async function addPost(e) {
    e.preventDefault();
    const res = await axios.post(url, { title, body: "lab", userId: 1 });
    setPosts([res.data, ...posts]);
    setTitle("");
  }

  async function updateFirst() {
    const res = await axios.put(url + "/1", {
      id: 1,
      title: "Updated title",
      body: "lab",
      userId: 1,
    });
    setPosts(posts.map((post) => (post.id === 1 ? res.data : post)));
  }

  async function deletePost(id) {
    await axios.delete(url + "/" + id);
    setPosts(posts.filter((post) => post.id !== id));
  }

  return (
    <div>
      <form onSubmit={addPost}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <button onClick={updateFirst}>Update id 1</button>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            {post.title}{" "}
            <button onClick={() => deletePost(post.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

jsonplaceholder does not really store your post in a database. It still returns a fake success response, so you can practice the React code.

`filter` keeps every item that does not match the deleted id. That is how you remove one item from state without `splice`.

### Try yourself

**Task 1:** Load 5 users from `https://jsonplaceholder.typicode.com/users` with `fetch` and `useEffect`. Show `name` and `email`. Include a loading line.

**Task 2:** Using axios, `GET` the same users. Add a button that sends a `POST` to `https://jsonplaceholder.typicode.com/posts` with a title from an input. Show the returned `id` on the page.

---

## 26. React routing (basic SPA)

### What is it? (simple words)

**Routing** means choosing which component to show for a URL path.

In a multi page site, `/about` is another HTML file. In a React SPA, `/about` stays inside the same HTML file. React Router looks at the path and renders the matching component.

The page shell (menu, footer) stays. The middle changes.

Install the library:

```bash
npm install react-router-dom
```

### Syntax

```jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
```

| Piece | Job |
| --- | --- |
| `BrowserRouter` | Turns on routing. Wrap the app once. |
| `Link` | A menu link that does not reload the whole page |
| `Routes` | The list of path rules |
| `Route` | One path and the component to show |

Use `<Link to="/about">`, not `<a href="/about">`, for inside-the-app moves. A plain `<a>` reloads the browser.

### Example 1: Two pages

```jsx
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

function Home() {
  return <h1>Home page</h1>;
}

function About() {
  return <h1>About our department</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
```

Clicking About changes the URL and swaps `<h1>` without a full page reload. The nav stays.

### Example 2: Three pages in a small site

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
        <h1>Portal</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/courses">Courses</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
```

This is the basic SPA picture from Topic 1, now in real code.

### Try yourself

**Task 1:** Create routes `/` and `/contact`. The contact page shows your college name. Move between them with `Link`.

**Task 2:** Add a third route `/courses` that shows two subject names. Keep one header above all pages.

---

## 27. Form validation: controlled vs uncontrolled

### What is it? (simple words)

**Validation** means checking the form before you trust it. Example: name must not be empty, email must contain `@`.

**Controlled component:** React state holds the input value. Every keystroke updates state. You read the value from state. This is the normal React style.

**Uncontrolled component:** the input itself holds the value, like plain HTML. You read it when you need it, using a **ref**. `useRef` gives you that pointer. `ref.current` is the real input tag. `ref.current.value` is what the user typed.

| | Controlled | Uncontrolled |
| --- | --- | --- |
| Source of truth | React state | The DOM input |
| How you read it | `name` from `useState` | `nameRef.current.value` |
| How you watch typing | `onChange` | You usually do not |
| Good for beginners | Yes | Simple "read on submit" forms |

Show an error message in state, under the field. Check values inside `onSubmit`, after `preventDefault`.

### Syntax

Controlled:

```jsx
const [name, setName] = useState("");
<input value={name} onChange={(e) => setName(e.target.value)} />
```

Uncontrolled:

```jsx
const nameRef = useRef(null);
<input ref={nameRef} />
// later: nameRef.current.value
```

`useRef(null)` starts with an empty pointer. After render, React fills `current` with the input.

### Example 1: Controlled validation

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
      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />
      </div>
      <div>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
      </div>
      <button type="submit">Save</button>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {ok && <p style={{ color: "green" }}>{ok}</p>}
    </form>
  );
}
```

`trim()` removes spaces, so a name of only spaces fails the check. `return` stops the function so a bad form is not marked as saved.

### Example 2: Uncontrolled validation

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

There is no `value` and no `onChange`. The inputs are uncontrolled.

### Try yourself

**Task 1:** Build a controlled form with `phone`. On submit, show an error if the phone text is empty or shorter than 10 characters. If it is valid, show `Phone accepted`.

**Task 2:** Build an uncontrolled form with one `comment` textarea using `useRef`. On submit, show an error if it is empty. Otherwise show the comment text under the form.

---

## Quick revision

| Word | One simple line |
| --- | --- |
| MPA | Each click loads a new HTML page |
| SPA | One HTML page, JavaScript swaps the view |
| Library | Ready code you call. React is a library |
| Component | A function that returns a piece of UI |
| Export | Let other files use this |
| Import | Use something from another file |
| JSX | HTML-like syntax inside JavaScript |
| npm install | Download packages |
| npm start / npm run dev | Start the dev server |
| Props | Inputs from parent to child. Read only |
| State | Component memory. Changing it redraws the UI |
| Hook | A `use*` function for function components |
| key | An id so React can track a list row |
| Controlled input | State holds the value |
| Uncontrolled input | The DOM holds the value, read it with a ref |
| useEffect | Run side work after render |
| Context | Shared data without drilling props |
| Virtual DOM | In-memory copy used to update only what changed |

## Small mistakes that waste lab time

1. Component name starts with a small letter, so React treats it as an HTML tag.
2. `onClick={save()}` calls save during render. Use `onClick={save}`.
3. Using `class` instead of `className`.
4. Editing state with `push` or direct object changes, then wondering why the screen is stale.
5. Forgetting `e.preventDefault()` and watching the page reload.
6. Calling `fetch` in the component body instead of inside `useEffect`.
7. `map()` with no `key`.
8. A hook placed inside `if`.

## Suggested study order for one week

1. Day 1: Topics 0 to 5. Type JSX rules until the errors look familiar.
2. Day 2: Topics 6 to 11. Create an app and explain the folder to a friend.
3. Day 3: Topics 12 to 15. Build a card list that receives props and a counter with state.
4. Day 4: Topics 16 to 22. Class vs function on paper. Then lists, events, conditions, and a form.
5. Day 5: Topics 23 to 27. Context, one API list, three routes, and one validated form.

When you finish, you should be able to build a small student portal: a header, a list of students from an API, a form that adds a name with validation, and Home / Students / Contact routes.
