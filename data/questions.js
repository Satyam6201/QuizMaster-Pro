const QUESTIONS = [

/* =======================
   JAVASCRIPT – EASY
======================= */

{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which keyword is used to declare a variable that can be reassigned?",
  answers: [
    { text: "let", correct: true },
    { text: "const", correct: false },
    { text: "static", correct: false },
    { text: "define", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "What is the output of typeof null?",
  answers: [
    { text: "object", correct: true },
    { text: "null", correct: false },
    { text: "undefined", correct: false },
    { text: "number", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which method converts JSON string to JavaScript object?",
  answers: [
    { text: "JSON.parse()", correct: true },
    { text: "JSON.stringify()", correct: false },
    { text: "JSON.object()", correct: false },
    { text: "JSON.convert()", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which symbol is used for single-line comments?",
  answers: [
    { text: "//", correct: true },
    { text: "/* */", correct: false },
    { text: "<!-- -->", correct: false },
    { text: "#", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which function prints output to the console?",
  answers: [
    { text: "console.log()", correct: true },
    { text: "print()", correct: false },
    { text: "log()", correct: false },
    { text: "echo()", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which data type is NOT primitive?",
  answers: [
    { text: "Object", correct: true },
    { text: "Number", correct: false },
    { text: "String", correct: false },
    { text: "Boolean", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which operator checks value and type?",
  answers: [
    { text: "===", correct: true },
    { text: "==", correct: false },
    { text: "=", correct: false },
    { text: "!=", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "What is the default value of an uninitialized variable?",
  answers: [
    { text: "undefined", correct: true },
    { text: "null", correct: false },
    { text: "0", correct: false },
    { text: "NaN", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which method adds an element to the end of an array?",
  answers: [
    { text: "push()", correct: true },
    { text: "pop()", correct: false },
    { text: "shift()", correct: false },
    { text: "unshift()", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which method removes the last element of an array?",
  answers: [
    { text: "pop()", correct: true },
    { text: "push()", correct: false },
    { text: "shift()", correct: false },
    { text: "slice()", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "What does NaN stand for?",
  answers: [
    { text: "Not a Number", correct: true },
    { text: "No assigned Number", correct: false },
    { text: "Negative Number", correct: false },
    { text: "New a Number", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which keyword is used to define a constant?",
  answers: [
    { text: "const", correct: true },
    { text: "let", correct: false },
    { text: "var", correct: false },
    { text: "static", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which method converts a string to uppercase?",
  answers: [
    { text: "toUpperCase()", correct: true },
    { text: "upper()", correct: false },
    { text: "capitalize()", correct: false },
    { text: "toCaps()", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "What will Boolean(0) return?",
  answers: [
    { text: "false", correct: true },
    { text: "true", correct: false },
    { text: "null", correct: false },
    { text: "undefined", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which loop is guaranteed to run at least once?",
  answers: [
    { text: "do...while", correct: true },
    { text: "for", correct: false },
    { text: "while", correct: false },
    { text: "foreach", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which method joins array elements into a string?",
  answers: [
    { text: "join()", correct: true },
    { text: "concat()", correct: false },
    { text: "merge()", correct: false },
    { text: "combine()", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which keyword stops a loop?",
  answers: [
    { text: "break", correct: true },
    { text: "stop", correct: false },
    { text: "exit", correct: false },
    { text: "return", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "What does isNaN() check?",
  answers: [
    { text: "Whether value is Not a Number", correct: true },
    { text: "Whether value is null", correct: false },
    { text: "Whether value is undefined", correct: false },
    { text: "Whether value is string", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "easy",
  question: "Which method converts an array to string?",
  answers: [
    { text: "toString()", correct: true },
    { text: "stringify()", correct: false },
    { text: "joinAll()", correct: false },
    { text: "convert()", correct: false }
  ]
},


/* =======================
   JAVASCRIPT – MEDIUM
======================= */

{
  category: "JavaScript",
  difficulty: "medium",
  question: "What is the result of `typeof NaN`?",
  answers: [
    { text: "number", correct: true },
    { text: "NaN", correct: false },
    { text: "undefined", correct: false },
    { text: "object", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "What does `Array.prototype.map()` return?",
  answers: [
    { text: "A new array", correct: true },
    { text: "The original array", correct: false },
    { text: "A boolean value", correct: false },
    { text: "An object", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "Which method stops event propagation?",
  answers: [
    { text: "event.stopPropagation()", correct: true },
    { text: "event.preventDefault()", correct: false },
    { text: "event.stop()", correct: false },
    { text: "event.cancel()", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "What is the output of `Boolean([])`?",
  answers: [
    { text: "true", correct: true },
    { text: "false", correct: false },
    { text: "undefined", correct: false },
    { text: "null", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "What does `setTimeout(fn, 0)` do?",
  answers: [
    { text: "Executes after current call stack clears", correct: true },
    { text: "Executes immediately", correct: false },
    { text: "Blocks execution", correct: false },
    { text: "Runs before synchronous code", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "Which operator checks both value and type?",
  answers: [
    { text: "===", correct: true },
    { text: "==", correct: false },
    { text: "=", correct: false },
    { text: "!=", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "What will `console.log(0.1 + 0.2 === 0.3)` output?",
  answers: [
    { text: "false", correct: true },
    { text: "true", correct: false },
    { text: "NaN", correct: false },
    { text: "undefined", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "Which method converts an array to a string?",
  answers: [
    { text: "join()", correct: true },
    { text: "split()", correct: false },
    { text: "concat()", correct: false },
    { text: "slice()", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "What is the purpose of `event.preventDefault()`?",
  answers: [
    { text: "Prevents default browser behavior", correct: true },
    { text: "Stops event bubbling", correct: false },
    { text: "Removes event listener", correct: false },
    { text: "Refreshes the page", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "medium",
  question: "Which statement about promises is correct?",
  answers: [
    { text: "A promise represents a future value", correct: true },
    { text: "Promises are synchronous", correct: false },
    { text: "Promises block execution", correct: false },
    { text: "Promises cannot fail", correct: false }
  ]
},

/* =======================
   JAVASCRIPT – HARD (INTERVIEW)
======================= */

{
  category: "JavaScript",
  difficulty: "hard",
  question: "What is the output?\nconsole.log(1 + '2' + '2')",
  answers: [
    { text: "122", correct: true },
    { text: "14", correct: false },
    { text: "5", correct: false },
    { text: "NaN", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "What is a pure function?",
  answers: [
    { text: "No side effects & same output for same input", correct: true },
    { text: "Modifies global variables", correct: false },
    { text: "Async only", correct: false },
    { text: "Recursive function", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "What does debounce do?",
  answers: [
    { text: "Delays execution until inactivity", correct: true },
    { text: "Executes immediately", correct: false },
    { text: "Stops propagation", correct: false },
    { text: "Runs continuously", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "Difference between == and ===?",
  answers: [
    { text: "=== checks type & value", correct: true },
    { text: "Both are same", correct: false },
    { text: "== checks type only", correct: false },
    { text: "=== does coercion", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "What is closure?",
  answers: [
    { text: "Function remembering outer scope", correct: true },
    { text: "Block scope", correct: false },
    { text: "Promise chain", correct: false },
    { text: "Event loop", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "What is hoisting?",
  answers: [
    { text: "Moving declarations to top", correct: true },
    { text: "Copying variables", correct: false },
    { text: "Deleting scope", correct: false },
    { text: "Async execution", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "What is event delegation?",
  answers: [
    { text: "Handling events via parent", correct: true },
    { text: "Multiple listeners", correct: false },
    { text: "Inline events", correct: false },
    { text: "Stopping bubbling", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "What is the event loop?",
  answers: [
    { text: "Manages async callbacks", correct: true },
    { text: "Loops events infinitely", correct: false },
    { text: "Blocks execution", correct: false },
    { text: "Runs only promises", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "What does Object.freeze() do?",
  answers: [
    { text: "Prevents object modification", correct: true },
    { text: "Deletes object", correct: false },
    { text: "Makes deep copy", correct: false },
    { text: "Freezes execution", correct: false }
  ]
},
{
  category: "JavaScript",
  difficulty: "hard",
  question: "What is currying?",
  answers: [
    { text: "Function returning another function", correct: true },
    { text: "Recursive execution", correct: false },
    { text: "Async chaining", correct: false },
    { text: "Memoization", correct: false }
  ]
},

/* =======================
   HTML – INTERVIEW
======================= */

{
  category: "HTML",
  difficulty: "easy",
  question: "Which tag is semantic?",
  answers: [
    { text: "<header>", correct: true },
    { text: "<div>", correct: false },
    { text: "<span>", correct: false },
    { text: "<b>", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "easy",
  question: "Purpose of alt attribute?",
  answers: [
    { text: "Accessibility & SEO", correct: true },
    { text: "Styling image", correct: false },
    { text: "Animation", correct: false },
    { text: "Compression", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "medium",
  question: "What does defer do?",
  answers: [
    { text: "Executes script after HTML parsing", correct: true },
    { text: "Blocks rendering", correct: false },
    { text: "Loads CSS", correct: false },
    { text: "Executes immediately", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "medium",
  question: "Difference between id and class?",
  answers: [
    { text: "ID is unique, class is reusable", correct: true },
    { text: "Class is unique", correct: false },
    { text: "ID is reusable", correct: false },
    { text: "No difference", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "medium",
  question: "What is viewport meta tag?",
  answers: [
    { text: "Controls responsive layout", correct: true },
    { text: "SEO tag", correct: false },
    { text: "Script loader", correct: false },
    { text: "Font controller", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "hard",
  question: "Difference between section & article?",
  answers: [
    { text: "Article is independent content", correct: true },
    { text: "Both same", correct: false },
    { text: "Section deprecated", correct: false },
    { text: "Article is inline", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "hard",
  question: "What is ARIA?",
  answers: [
    { text: "Accessibility roles & states", correct: true },
    { text: "CSS framework", correct: false },
    { text: "JS API", correct: false },
    { text: "HTML validator", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "hard",
  question: "What is shadow DOM?",
  answers: [
    { text: "Encapsulated DOM for components", correct: true },
    { text: "Hidden HTML", correct: false },
    { text: "Deprecated DOM", correct: false },
    { text: "Server DOM", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "hard",
  question: "Purpose of data-* attributes?",
  answers: [
    { text: "Store custom data", correct: true },
    { text: "Style elements", correct: false },
    { text: "Load scripts", correct: false },
    { text: "SEO tags", correct: false }
  ]
},
{
  category: "HTML",
  difficulty: "hard",
  question: "What does async attribute do?",
  answers: [
    { text: "Loads script without blocking", correct: true },
    { text: "Delays execution", correct: false },
    { text: "Executes after DOM", correct: false },
    { text: "Loads CSS", correct: false }
  ]
},

/* =======================
   CSS – INTERVIEW
======================= */

{
  category: "CSS",
  difficulty: "easy",
  question: "Which property controls stacking?",
  answers: [
    { text: "z-index", correct: true },
    { text: "display", correct: false },
    { text: "overflow", correct: false },
    { text: "float", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "easy",
  question: "Default position value?",
  answers: [
    { text: "static", correct: true },
    { text: "relative", correct: false },
    { text: "absolute", correct: false },
    { text: "fixed", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "medium",
  question: "Difference between display:none & visibility:hidden?",
  answers: [
    { text: "display removes element from layout", correct: true },
    { text: "Both same", correct: false },
    { text: "visibility removes layout", correct: false },
    { text: "display hides visually only", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "medium",
  question: "What is box model?",
  answers: [
    { text: "Content + padding + border + margin", correct: true },
    { text: "Only content", correct: false },
    { text: "Layout grid", correct: false },
    { text: "Positioning model", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "medium",
  question: "What does overflow:hidden do?",
  answers: [
    { text: "Hides overflow content", correct: true },
    { text: "Deletes content", correct: false },
    { text: "Scrolls automatically", correct: false },
    { text: "Resizes container", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "hard",
  question: "What does flex:1 mean?",
  answers: [
    { text: "grow:1 shrink:1 basis:0", correct: true },
    { text: "width 100%", correct: false },
    { text: "align center", correct: false },
    { text: "display flex", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "hard",
  question: "Difference between em & rem?",
  answers: [
    { text: "rem is relative to root", correct: true },
    { text: "Both same", correct: false },
    { text: "em fixed unit", correct: false },
    { text: "rem relative to parent", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "hard",
  question: "What is specificity?",
  answers: [
    { text: "Rule priority calculation", correct: true },
    { text: "CSS speed", correct: false },
    { text: "Browser rendering", correct: false },
    { text: "Layout system", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "hard",
  question: "What is BEM?",
  answers: [
    { text: "CSS naming methodology", correct: true },
    { text: "CSS framework", correct: false },
    { text: "Preprocessor", correct: false },
    { text: "Animation library", correct: false }
  ]
},
{
  category: "CSS",
  difficulty: "hard",
  question: "What does will-change do?",
  answers: [
    { text: "Hints browser for optimization", correct: true },
    { text: "Forces repaint", correct: false },
    { text: "Improves SEO", correct: false },
    { text: "Loads assets", correct: false }
  ]
},

/* =======================
   REACT – INTERVIEW LEVEL
======================= */

{
  category: "React",
  difficulty: "easy",
  question: "What is JSX?",
  answers: [
    { text: "JavaScript syntax extension", correct: true },
    { text: "Template engine", correct: false },
    { text: "HTML file", correct: false },
    { text: "CSS library", correct: false }
  ]
},
{
  category: "React",
  difficulty: "easy",
  question: "What is state?",
  answers: [
    { text: "Component data storage", correct: true },
    { text: "CSS style", correct: false },
    { text: "API response", correct: false },
    { text: "HTML attribute", correct: false }
  ]
},
{
  category: "React",
  difficulty: "medium",
  question: "Why keys are used in lists?",
  answers: [
    { text: "Efficient reconciliation", correct: true },
    { text: "Styling", correct: false },
    { text: "Routing", correct: false },
    { text: "Event handling", correct: false }
  ]
},
{
  category: "React",
  difficulty: "medium",
  question: "What does useEffect do?",
  answers: [
    { text: "Handles side effects", correct: true },
    { text: "Manages state", correct: false },
    { text: "Routing", correct: false },
    { text: "Styling", correct: false }
  ]
},
{
  category: "React",
  difficulty: "medium",
  question: "Why not update state directly?",
  answers: [
    { text: "No re-render", correct: true },
    { text: "Syntax error", correct: false },
    { text: "Crash app", correct: false },
    { text: "JS limitation", correct: false }
  ]
},
{
  category: "React",
  difficulty: "hard",
  question: "What is reconciliation?",
  answers: [
    { text: "Virtual DOM diffing", correct: true },
    { text: "DOM cleanup", correct: false },
    { text: "Routing", correct: false },
    { text: "State merge", correct: false }
  ]
},
{
  category: "React",
  difficulty: "hard",
  question: "Purpose of useMemo?",
  answers: [
    { text: "Memoize expensive calculations", correct: true },
    { text: "API calls", correct: false },
    { text: "State updates", correct: false },
    { text: "Routing", correct: false }
  ]
},
{
  category: "React",
  difficulty: "hard",
  question: "What is prop drilling?",
  answers: [
    { text: "Passing props deeply", correct: true },
    { text: "State mutation", correct: false },
    { text: "Lazy loading", correct: false },
    { text: "Code splitting", correct: false }
  ]
},
{
  category: "React",
  difficulty: "hard",
  question: "How does React handle XSS?",
  answers: [
    { text: "Escapes JSX by default", correct: true },
    { text: "Does not protect", correct: false },
    { text: "Uses CSP", correct: false },
    { text: "Sanitizes HTML always", correct: false }
  ]
},
{
  category: "React",
  difficulty: "hard",
  question: "What is lazy loading?",
  answers: [
    { text: "Load components on demand", correct: true },
    { text: "Load everything upfront", correct: false },
    { text: "Delay rendering forever", correct: false },
    { text: "Skip rendering", correct: false }
  ]
}
];