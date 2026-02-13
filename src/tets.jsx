const tasks = [
  {
    id: 1,
    title: "Learn JavaScript",
    description: "Complete array and object concepts in JS",
    createdDate: "2026-02-13"
  },
  {
    id: 2,
    title: "DSA Practice",
    description: "Solve 5 problems on recursion",
    createdDate: "2026-02-12"
  },
  {
    id: 3,
    title: "Build Todo App",
    description: "Add edit and filter functionality",
    createdDate: "2026-02-11"
  },
  {
    id: 4,
    title: "Networking Study",
    description: "Understand TCP and UDP difference",
    createdDate: "2026-02-10"
  },
  {
    id: 5,
    title: "Workout",
    description: "30 minutes full body workout",
    createdDate: "2026-02-09"
  }
];

let search="work";
let filterdArray=tasks.filter((task)=>{
    task.title.toLowerCase().includes(search.toLowerCase());
    return task;
})
console.log(filterdArray);
