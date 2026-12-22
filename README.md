<div align="center">

<img src="assets/javascript-learning-banner.svg" alt="JavaScript Basics to Advanced banner" width="100%">

# JavaScript: Basics to Advanced

**A structured, hands-on JavaScript learning repository — from first steps to modern language features and browser projects.**

[![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Runtime-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-8B5CF6?style=for-the-badge)](LICENSE)
[![Learning](https://img.shields.io/badge/Type-Learning%20Repository-06B6D4?style=for-the-badge)](#)

[Explore Topics](#-learning-roadmap) · [Run Examples](#-getting-started) · [Projects](#-mini-projects) · [Contributing](CONTRIBUTING.md)

</div>

---

## About

This repository is a practical collection of JavaScript examples, exercises, algorithms, and small browser-based projects. It is organized to make learning progressive: understand one concept, run its example, experiment with it, and then apply it in a small project.

It is a learning-in-progress repository, not a finished JavaScript course or a claim of complete coverage of the language.

## ✨ What You'll Find

- **Core JavaScript:** variables, data types, operators, conditions, loops, strings, arrays, objects, and functions.
- **Browser JavaScript:** DOM manipulation, events, forms, the Browser Object Model, and browser storage.
- **Modern JavaScript:** closures, promises, `async`/`await`, classes, prototypes, ES6+ syntax, and modules.
- **Problem solving:** searching, sorting, and beginner-friendly practice problems.
- **Hands-on projects:** five small applications built with HTML, CSS, and JavaScript.

## 🧭 Learning Roadmap

| # | Topic | What to study |
|---|---|---|
| 01 | [JavaScript Basics](01_JavaScript_Basics/) | Output, comments, variables, types, conversion, input, operators |
| 02 | [Conditions and Loops](02_Conditions_and_Loops/) | `if/else`, `switch`, loops, `break`, `continue`, nested loops |
| 03 | [Strings](03_Strings/) | String basics, methods, slicing, searching |
| 04 | [Data Structures](04_Data_Structures/) | Arrays, array methods, objects, sets, maps, destructuring |
| 05 | [Functions](05_Functions/) | Declarations, parameters, return values, arrows, callbacks, scope, recursion |
| 06 | [DOM](06_DOM/) | Selecting elements, events, styles, forms, creating elements |
| 07 | [BOM](07_BOM/) | Window, screen, location, history, navigator |
| 08 | [Exception Handling](08_Exception_Handling/) | `try`, `catch`, `finally`, `throw` |
| 09 | [Advanced JavaScript](09_Advanced_JavaScript/) | Closures, promises, async/await, `this`, classes, inheritance, prototypes |
| 10 | [ES6+](10_ES6_Plus/) | `let`/`const`, spread, template literals, optional chaining, modules |
| 11 | [Algorithms](11_Algorithms/) | Linear/binary search, bubble/selection/insertion sort |
| 12 | [Browser Storage](12_Browser_Storage/) | Local Storage, Session Storage, JSON data |
| 13 | [Practice Problems](13_Practice_Problems/) | Number problems, strings, factorial, Fibonacci, patterns, arrays |

See the [detailed learning path](docs/LEARNING_PATH.md) for suggested study order and practice guidance.

## 🚀 Getting Started

### Requirements

- A modern web browser (Chrome, Firefox, Edge, or similar)
- [Node.js](https://nodejs.org/) for command-line examples
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)
- Git (optional, for cloning the repository)

### Clone the repository

```bash
git clone https://github.com/Afnan-Ghoni-Brinto/JavaScript-Basics-to-Advanced.git
cd JavaScript-Basics-to-Advanced
```

### Run a Node.js example

```bash
node 01_JavaScript_Basics/01_hello_world.js
```

Run any other standalone `.js` file in the same way. For example:

```bash
node 02_Conditions_and_Loops/03_for_loop.js
node 11_Algorithms/02_binary_search.js
```

### Run browser examples

Open the corresponding `.html` file in your browser. For example:

```text
06_DOM/01_select_elements.html
12_Browser_Storage/01_local_storage.html
```

Browser APIs such as `document`, `window`, and `localStorage` are provided by the browser and are not available in ordinary Node.js scripts.

### Check JavaScript syntax

```bash
npm run check
```

This checks JavaScript files for syntax errors. It does not prove that browser interactions or application logic work correctly.

## 🧩 Mini Projects

| Project | Description | Open |
|---|---|---|
| Calculator | Basic arithmetic operations | [Calculator](Calculator/) |
| Number Guessing Game | Guess a randomly generated number | [Number Guessing Game](Number_Guessing_Game/) |
| To-Do List | Add, complete, delete, and persist tasks with Local Storage | [To-Do List](To_Do_List/) |
| Quiz Application | Answer JavaScript questions and track a score | [Quiz Application](Quiz_Application/) |
| Tic-Tac-Toe | Two-player browser game | [Tic-Tac-Toe](Tic_Tac_Toe/) |

To run a project, open its `index.html` file in a browser. No build step is required for these static projects.

## 📁 Repository Structure

```text
JavaScript-Basics-to-Advanced/
├── 01_JavaScript_Basics/
├── 02_Conditions_and_Loops/
├── 03_Strings/
├── 04_Data_Structures/
├── 05_Functions/
├── 06_DOM/
├── 07_BOM/
├── 08_Exception_Handling/
├── 09_Advanced_JavaScript/
├── 10_ES6_Plus/
├── 11_Algorithms/
├── 12_Browser_Storage/
├── 13_Practice_Problems/
├── Calculator/
├── Number_Guessing_Game/
├── Quiz_Application/
├── Tic_Tac_Toe/
├── To_Do_List/
├── assets/
├── docs/
├── scripts/
├── package.json
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## 🧠 How to Learn With This Repository

1. Follow the numbered folders in order, or choose a topic you need to revise.
2. Read the example before running it.
3. Predict the output, then execute the file and compare.
4. Change values and experiment with edge cases.
5. Solve the practice problems without looking at a solution first.
6. Build or extend one of the mini projects to combine concepts.

## 🗺️ Planned Improvements

- [ ] Add concise concept notes and expected output to every lesson.
- [ ] Add exercises with separate solution files and explanations.
- [ ] Add more examples for objects, asynchronous JavaScript, and modules.
- [ ] Add screenshots and feature descriptions for each mini project.
- [ ] Add automated browser-level tests for the mini projects.
- [ ] Expand accessibility, input validation, and responsive styling in the projects.

## 🤝 Contributing

Suggestions, corrections, and beginner-friendly examples are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## 👤 Author

**Afnan Ghoni Brinto**  
Computer Science Student | Learning Software & Web Development

- GitHub: [@Afnan-Ghoni-Brinto](https://github.com/Afnan-Ghoni-Brinto)
- Repository: [JavaScript-Basics-to-Advanced](https://github.com/Afnan-Ghoni-Brinto/JavaScript-Basics-to-Advanced)

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

**Learn consistently. Practice deliberately. Build things.**

</div>
