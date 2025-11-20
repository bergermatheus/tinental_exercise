import type { Teacher } from "../types/index";

let teachers: Teacher[] = [
  { id: 1, firstName: "John", lastName: "Doe", subject: "Math" },
  { id: 2, firstName: "Jane", lastName: "Smith", subject: "Science" },
];
let currentId = 3;

export const teacherService = {
  getAll(): Teacher[] {
    return teachers;
  },
  add(teacher: Omit<Teacher, "id">): Teacher {
    const newTeacher: Teacher = {
      ...teacher,
      id: currentId,
    };
    teachers.push(newTeacher);
    currentId++;
    return newTeacher;
  },
};
