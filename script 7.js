let students = [
  { id: 1, name: "Aarav", marks: 78, attendance: 88 },
  { id: 2, name: "Diya", marks: 54, attendance: 76 },
  { id: 3, name: "Kabir", marks: 91, attendance: 95 },
  { id: 4, name: "Meera", marks: 66, attendance: 82 },
  { id: 5, name: "Rohan", marks: 48, attendance: 70 }
];

let screenLog = "";
function show(label, value) {
  console.log(label, value);
  screenLog += label + " " + JSON.stringify(value, null, 2) + "\n\n";
}

let studentId3 = students.find(function (student) {
  return student.id === 3;
});
show("2. Student with ID 3 (find):", studentId3);

let studentNames = students.map(function (student) {
  return student.name;
});
show("3. Names of all students (map):", studentNames);

let passedStudents = students.filter(function (student) {
  return student.marks >= 60;
});
show("4. Students with 60 or more marks (filter):", passedStudents);

console.log("5. Name and Marks of each student (forEach):");
screenLog += "5. Name and Marks of each student (forEach):\n";
students.forEach(function (student) {
  let line = student.name + " - Marks: " + student.marks;
  console.log(line);
  screenLog += "  " + line + "\n";
});
screenLog += "\n";

let totalMarks = students.reduce(function (sum, student) {
  return sum + student.marks;
}, 0);
show("6. Total Marks of all students (reduce):", totalMarks);

let averageMarks = students.reduce(function (sum, student) {
  return sum + student.marks;
}, 0) / students.length;
show("7. Average Marks of all students (reduce):", averageMarks);

if (typeof document !== "undefined") {
  document.getElementById("console-output").textContent = screenLog;
}
