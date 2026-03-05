# React Revision Repository

## Purpose

This repository is created to **revise and practice React concepts** step by step.

Each concept will be implemented in a **separate folder with small examples** so it is easy to revisit during interviews or revision.

---

# Tech Stack

* React
* Vite
* JavaScript
* ESLint

---

# Project Setup

## 1️⃣ Create Project

Project was created using Vite.

```
npm create vite@latest react-revision
```

Options selected:

```
Framework: React
Variant: JavaScript
Vite Version: Stable (Not Beta)
```

---

## 2️⃣ Install Dependencies

After project creation:

```
cd react-revision
npm install
```

---

## 3️⃣ Run Development Server

Start the project:

```
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

# Project Folder Structure

```
react-revision
│
├── public
│
├── src
│   ├── assets
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

# Next Step: React Concept Revision Structure

We will organize React concepts inside `src/concepts`.

```
src
│
├── concepts
│   ├── 01-jsx
│   ├── 02-components
│   ├── 03-props
│   ├── 04-state
│   ├── 05-events
│   ├── 06-conditional-rendering
│   ├── 07-lists-keys
│   ├── 08-useEffect
│   ├── 09-useRef
│   ├── 10-context-api
│   ├── 11-custom-hooks
│   ├── 12-react-router
│   ├── 13-performance
│   └── 14-testing
```

Each folder will contain:

```
concept-name
 ├── Example.jsx
 └── notes.md
```

---

# Example Concept

Example: `src/concepts/04-state/Counter.jsx`

```
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;
```

---

# Future Topics

We will cover:

Core React

* JSX
* Components
* Props
* State
* Events
* Lists & Keys

Hooks

* useState
* useEffect
* useRef
* useMemo
* useCallback

Advanced

* Context API
* Custom Hooks
* React Router
* Performance Optimization
* React Testing

---

# Goal

Create a **complete React revision reference** that can be used for:

* Interview preparation
* React fundamentals revision
* Experimenting with concepts
