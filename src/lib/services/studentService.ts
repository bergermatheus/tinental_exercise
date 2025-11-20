import type { Student } from "../types/index";

let students: Student[] = [
  { id: 1, firstName: "John", lastName: "Doe", age: 20, class: "1A" },
  { id: 2, firstName: "Jane", lastName: "Smith", age: 21, class: "1B" },
];
let currentId = 3;

export const studentService = {
  getAll(): Student[] {
    return students;
  },
  add(student: Omit<Student, "id">): Student {
    const newStudent: Student = {
      ...student,
      id: currentId,
    };
    students.push(newStudent);
    currentId++;
    return newStudent;
  },
};
