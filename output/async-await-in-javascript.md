# async/await in JavaScript

## Context

JavaScript is single-threaded, meaning it can only do one thing at a time. To handle operations that take time — like fetching data from an API, reading a file, or querying a database — JavaScript uses asynchronous programming. Without it, your program would freeze and wait for each slow operation to finish before moving on. `async/await` is the modern syntax for writing asynchronous code that reads almost like synchronous code, making it far easier to follow than the older callback or Promise chain styles.

Under the hood, `async/await` is built on top of Promises. When you mark a function with the `async` keyword, it automatically returns a Promise. Inside that function, the `await` keyword pauses execution until a Promise resolves, then gives you the resolved value directly. Critically, `await` only pauses the *current function* — the rest of your program keeps running. This is what makes it non-blocking. If something goes wrong, the Promise rejects and you can catch the error using a standard `try/catch` block, just like synchronous error handling.

Three key concepts to internalize before starting: (1) `await` can only be used inside an `async` function; (2) multiple independent async operations should be run in parallel using `Promise.all()` rather than awaiting them one by one, which would be unnecessarily slow; and (3) unhandled Promise rejections will crash your Node.js process, so always handle errors. Understanding these will help you write async code that is both correct and efficient.

## Assignment

Build a small Node.js command-line tool that fetches data from a public REST API, processes it, and writes a summary to a local file. You will use `async/await` throughout — no raw `.then()` chains allowed.

You will use the free, no-auth-required API at `https://jsonplaceholder.typicode.com`, which provides fake but realistic data.

### Tasks

1. Create a new project folder called `async-practice` and initialize it with `npm init -y`.
2. Install the `node-fetch` package (`npm install node-fetch`) to use `fetch` in Node.js, and set `"type": "module"` in your `package.json` to enable ES module syntax.
3. Create a file called `index.js`. Write an `async` function named `fetchUser(userId)` that fetches `https://jsonplaceholder.typicode.com/users/{userId}` and returns the parsed JSON object.
4. Write a second `async` function named `fetchPostsByUser(userId)` that fetches `https://jsonplaceholder.typicode.com/posts?userId={userId}` and returns the array of posts.
5. Write a main `async` function that fetches **both** the user and their posts **in parallel** using `Promise.all()` for users with IDs 1, 2, and 3 — one `Promise.all` call per user, or a single outer `Promise.all` for all three users at once.
6. In the same main function, build a summary string for each user in this format:
   ```
   User: Leanne Graham (Sincere@april.biz)
   Posts: 10
   ```
7. Write the combined summary for all three users to a file called `summary.txt` using `fs/promises` (`import { writeFile } from 'fs/promises'`).
8. Wrap the entire body of your main function in a `try/catch` block and log any errors to `console.error`.
9. Call your main function at the bottom of the file and run the script with `node index.js`.

### Deliverables

- A working `index.js` that runs without errors and uses `async/await` exclusively (no `.then()` chains).
- A generated `summary.txt` containing a formatted summary for users 1, 2, and 3.
- Be able to explain: why `Promise.all()` was used instead of three sequential `await` calls, and what would happen if you removed the `try/catch` and the API returned a 500 error.