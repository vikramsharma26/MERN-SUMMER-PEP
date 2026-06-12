const students = [
  { id: 1, name: 'Aman', marks: 85, attendance: 92 },
  { id: 2, name: 'Riya', marks: 38, attendance: 76 },
  { id: 3, name: 'Karan', marks: 67, attendance: 81 },
  { id: 4, name: 'Simran', marks: 91, attendance: 88 },
  { id: 5, name: 'Raj', marks: 45, attendance: 60 },
  { id: 6, name: 'Neha', marks: 29, attendance: 95 }
];

console.log("--- PASSED STUDENTS ---");

students
  .filter(student => student.marks >= 40)
  .map(student => console.log(`${student.name} has passed.`));


console.log("\n--- STUDENT REPORT WITH GRADES ---");

const studentReport = students.map(student => {
  let grade = 'F';
  if (student.marks >= 80) grade = 'A';
  else if (student.marks >= 60) grade = 'B';
  else if (student.marks >= 40) grade = 'C';

  console.log(`Name: ${student.name}, Marks: ${student.marks}, Attendance: ${student.attendance}%, Grade: ${grade}`);
  
  return { name: student.name, marks: student.marks, attendance: student.attendance, grade };
});


console.log("\n--- CLASS METRICS ---");

const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
const average = totalMarks / students.length;
console.log(`Class Average Marks: ${average.toFixed(2)}`);


const topper = students.reduce((best, student) => student.marks > best.marks ? student : best);
console.log(`Class Topper: ${topper.name} with ${topper.marks} marks`);