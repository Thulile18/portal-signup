// ============================================================
//  async.js  –  Asynchronous Programming Tasks
// ============================================================


// -----------------------------------------------------------
//  Fake Student Database
//
//  We define this as a plain array of objects to simulate what
//  a real database table would look like — the same structure
//  you would see if you exported a spreadsheet of student
//  records into JavaScript. Each object represents one row,
//  and each key represents a column. This makes it easy to
//  swap in a real data source later without changing the logic
//  that reads from it.
// -----------------------------------------------------------
const studentDatabase = [
  { id: 1, firstName: "Amara",   lastName: "Nkosi",    email: "amara.nkosi@edu.co.za",    course: "Web Development",       age: 22 },
  { id: 2, firstName: "Liam",    lastName: "Patel",    email: "liam.patel@edu.co.za",     course: "Data Science",          age: 25 },
  { id: 3, firstName: "Zanele",  lastName: "Dlamini",  email: "zanele.dlamini@edu.co.za", course: "Cybersecurity",         age: 20 },
  { id: 4, firstName: "Carlos",  lastName: "Mendes",   email: "carlos.mendes@edu.co.za",  course: "UX / UI Design",        age: 23 },
  { id: 5, firstName: "Priya",   lastName: "Singh",    email: "priya.singh@edu.co.za",    course: "Software Engineering",  age: 21 },
];


// -----------------------------------------------------------
//  Question 1 – Synchronous JavaScript
//
//  The purpose here is not just to print three lines — it is
//  to prove that the JS engine processes each statement in
//  the exact order it appears in source code before moving on.
//  There is no scheduler, no callback queue, and no event loop
//  involved; the call stack runs top-to-bottom and the output
//  will always appear in the same sequence regardless of how
//  long each log takes to render. This is the baseline
//  behaviour that makes asynchronous patterns meaningful by
//  contrast.
// -----------------------------------------------------------
function demonstrateSynchronous() {
  // Each log fires and completes before the next line is read.
  // If JS were multi-threaded or lazy, the order could vary —
  // the fact that it never does is the whole point of this demo.
  console.log("Step-1 – The function is starting");
  console.log("Step-2 – The Process is in action");
  console.log("Step-3 – The function reached the final stage");
}

demonstrateSynchronous();


// -----------------------------------------------------------
//  Question 2 – setTimeout()
//
//  setTimeout doesn't pause the thread — it hands the callback
//  to the browser's Web API layer and lets JS continue running.
//  Only after the specified delay (3000 ms) does the callback
//  get pushed onto the event-loop queue and eventually executed.
//  This is why we log a "please wait" message first: to make it
//  visible that the rest of the script isn't blocked while the
//  timer counts down in the background.
// -----------------------------------------------------------
function fetchAllStudents() {
  // This line executes immediately — the timer hasn't started yet.
  console.log("Fetching student records… please wait 3 seconds.");

  setTimeout(function () {
    // Everything inside here runs ~3 seconds later, after the
    // call stack has cleared, courtesy of the event loop.
    // In a real app this callback would receive a server response
    // rather than reading from a local array.
    console.log("✅ Student records retrieved:");

    // forEach is used instead of a for-loop because it expresses
    // intent more clearly: "do this for every student" rather than
    // managing an index variable manually.
    studentDatabase.forEach(function (student) {
      console.log(
        `ID: ${student.id} | ${student.firstName} ${student.lastName} | ` +
        `Email: ${student.email} | Course: ${student.course} | Age: ${student.age}`
      );
    });
  }, 3000);
}

fetchAllStudents();
