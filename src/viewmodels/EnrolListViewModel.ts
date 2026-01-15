import { useState } from "react";
import type { Student } from "../entities/Student";
import { v4 as uuidv4 } from "uuid";

// Este ViewModel maneja la lista de estudiantes matriculados
// Se encarga de agregar, actualizar y eliminar alumnos de la lista
export class EnrolListViewModel {
  private items: Student[] = [];
  private setItemsState: (value: Student[]) => void;

  constructor(setItems: (value: Student[]) => void) {
    this.setItemsState = setItems;
  }

  getItems(): Student[] {
    return this.items;
  }

  // Agregamos un nuevo estudiante a la lista. Si no tiene ID, le generamos uno único
  addStudent(student: Student): void {
    const newStudent: Student = {
      ...student,
      id: student.id || uuidv4(),
    };
    this.items = [...this.items, newStudent];
    this.setItemsState(this.items);
  }

  // Actualizamos los datos de un estudiante que ya existe (por ID)
  // Devolvemos los datos viejos para poder ajustar los contadores si cambió el programa
  updateStudent(student: Student): Student | undefined {
    const studentIndex = this.items.findIndex((item) => item.id === student.id);

    if (studentIndex !== -1) {
      const oldStudent = this.items[studentIndex];
      const updatedItems = [...this.items];
      updatedItems[studentIndex] = { ...student };
      this.items = updatedItems;
      this.setItemsState(this.items);
      return oldStudent;
    } else {
      console.log("No encontramos el estudiante con ID " + student.id);
      return undefined;
    }
  }

  // Eliminamos un estudiante de la lista (cuando clickeamos en borrar)\n
  deleteStudent(student: Student): void {
    this.items = this.items.filter((i) => i.id !== student.id);
    this.setItemsState(this.items);
  }

  // Procesa un estudiante: lo agrega si es nuevo o lo actualiza si ya existe
  // Devuelve info sobre si fue una actualización y cuáles eran los datos viejos
  processStudent(student: Student): {
    isUpdate: boolean;
    oldStudent?: Student;
  } {
    if (student.id === undefined) {
      this.addStudent(student);
      return { isUpdate: false };
    } else {
      const oldStudent = this.updateStudent(student);
      return { isUpdate: true, oldStudent };
    }
  }
}

export function useEnrolListViewModel() {
  const [items, setItems] = useState<Student[]>([]);
  const [viewModel] = useState(() => new EnrolListViewModel(setItems));

  return {
    viewModel,
    items,
  };
}
