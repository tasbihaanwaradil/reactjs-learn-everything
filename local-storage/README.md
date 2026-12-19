Here are your **README.md-ready revision notes**. You can copy these directly into your React learning repository.

# Local Storage in JavaScript & React

## 1. What is Local Storage?

- Local Storage is a browser storage mechanism provided by the Web Storage API.
- It stores data in **key-value pairs**.
- Data persists even after refreshing or closing the browser.
- Data remains until manually deleted.
- Local Storage stores data in **string format only**.
- It is synchronous.

## 2. Local Storage Methods

| Method                      | Description                        |
| --------------------------- | ---------------------------------- |
| `localStorage.setItem()`    | Stores data                        |
| `localStorage.getItem()`    | Retrieves data                     |
| `localStorage.removeItem()` | Removes a specific item            |
| `localStorage.clear()`      | Removes all local storage data     |
| `localStorage.key()`        | Returns a key at a given index     |
| `localStorage.length`       | Returns the number of stored items |

## 3. Storing Data – setItem()

To store data in Local Storage, use `setItem()`.

```
const user = {
  name: "Saad",
  age: 20,
};

localStorage.setItem("user", JSON.stringify(user));
```

**Why JSON.stringify()?**

Local Storage only stores strings. `JSON.stringify()` converts a JavaScript object into a JSON string.

## 4. Retrieving Data – getItem()

Use `getItem()` to retrieve stored data.

```
const getuser = localStorage.getItem("user");

console.log(getuser);
console.log(typeof getuser); // string
```

**Remember:** Even if we originally stored an object, `getItem()` returns it as a string.

## 5. Converting String into Object – JSON.parse()

To convert the retrieved JSON string back into a JavaScript object, use `JSON.parse()`.

```
const getuserr = JSON.parse(localStorage.getItem("user"));

console.log(getuserr);
console.log(typeof getuserr); // object
```

### Important Difference

| Method             | Conversion      |
| ------------------ | --------------- |
| `JSON.stringify()` | Object → String |
| `JSON.parse()`     | String → Object |

## 6. Removing Data

### Remove a Specific Item

```
localStorage.removeItem("user");
```

### Remove All Data

```
localStorage.clear();
```

## 7. Local Storage vs Session Storage

| Feature          | Local Storage          | Session Storage                   |
| ---------------- | ---------------------- | --------------------------------- |
| Data persistence | Until manually deleted | Until tab session ends            |
| Browser refresh  | Data remains           | Data remains                      |
| Browser restart  | Data remains           | Usually cleared when session ends |
| Storage format   | String                 | String                            |
| Scope            | Same origin            | Same origin and tab session       |

## 8. Using Local Storage in React

Example using `useState`:

```
import React, { useState } from "react";

const App = () => {
  const [name, setName] = useState(
    localStorage.getItem("name") || ""
  );

  const handleSave = () => {
    localStorage.setItem("name", name);
  };

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSave}>
        Save Name
      </button>
    </div>
  );
};

export default App;
```

**Important React Concept:**

Local Storage does not automatically trigger a React re-render when its data changes. React state manages UI updates.

## 9. Important Interview Points

1. Local Storage is part of the Web Storage API.
2. It stores data in string format.
3. It is synchronous.
4. Data persists after browser refresh and restart.
5. It is specific to an origin (protocol, domain, and port).
6. It has a limited storage capacity, commonly around 5 MB, depending on the browser.
7. Local Storage is accessible through JavaScript.
8. Avoid storing passwords, sensitive personal information, or authentication secrets in Local Storage.
9. Always use `JSON.stringify()` when storing objects and `JSON.parse()` when retrieving them.

## 10. Quick Revision

```
// Store data
localStorage.setItem("user", JSON.stringify(user));

// Get data
const data = localStorage.getItem("user");

// Convert string into object
const userData = JSON.parse(data);

// Remove specific item
localStorage.removeItem("user");

// Clear all data
localStorage.clear();
```

### Remember This!

- `setItem()` → Store data
- `getItem()` → Retrieve data
- `JSON.stringify()` → Object to String
- `JSON.parse()` → String to Object
- `removeItem()` → Delete specific item
- `clear()` → Delete all items

---

**End of Local Storage Notes**

Add a concise README introductionFix the unsafe JSON parsing example