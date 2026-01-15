import { useState } from "react";
import type { Student } from "../entities/Student";

// Este es el ViewModel principal de la app
// Aquí manejamos los datos del programa seleccionado y los contadores de matriculaciones
export class AppViewModel {
  private program: string = "UG";
  private ugEnrolments: number = 0;
  private pgEnrolments: number = 0;
  private setProgramState: (value: string) => void;
  private setUGEnrolmentsState: (value: number) => void;
  private setPGEnrolmentsState: (value: number) => void;

  constructor(
    setProgram: (value: string) => void,
    setUGEnrolments: (value: number) => void,
    setPGEnrolments: (value: number) => void
  ) {
    this.setProgramState = setProgram;
    this.setUGEnrolmentsState = setUGEnrolments;
    this.setPGEnrolmentsState = setPGEnrolments;
  }

  getProgram(): string {
    return this.program;
  }

  getUGEnrolments(): number {
    return this.ugEnrolments;
  }

  getPGEnrolments(): number {
    return this.pgEnrolments;
  }

  // Cuando el usuario cambia entre Grado y Postgrado
  changeProgram(newProgram: string): void {
    this.program = newProgram;
    this.setProgramState(newProgram);
  }

  // Suma uno al contador del programa que está seleccionado actualmente
  incrementEnrolments(): void {
    if (this.program === "UG") {
      this.ugEnrolments += 1;
      this.setUGEnrolmentsState(this.ugEnrolments);
    } else {
      this.pgEnrolments += 1;
      this.setPGEnrolmentsState(this.pgEnrolments);
    }
  }

  // Cuando eliminamos o cambiamos el programa de un estudiante, restamos del contador correspondiente
  decrementEnrolments(student: Student): void {
    if (student.program === "UG") {
      this.ugEnrolments -= 1;
      this.setUGEnrolmentsState(this.ugEnrolments);
    } else {
      this.pgEnrolments -= 1;
      this.setPGEnrolmentsState(this.pgEnrolments);
    }
  }

  // Devuelve cuántos alumnos hay matriculados en el programa que tenemos seleccionado
  getSelectedEnrolments(): number {
    return this.program === "UG" ? this.ugEnrolments : this.pgEnrolments;
  }
}

export function useAppViewModel() {
  const [program, setProgram] = useState("UG");
  const [ugEnrolments, setUGEnrolments] = useState(0);
  const [pgEnrolments, setPGEnrolments] = useState(0);
  const [viewModel] = useState(
    () => new AppViewModel(setProgram, setUGEnrolments, setPGEnrolments)
  );

  return {
    viewModel,
    program,
    ugEnrolments,
    pgEnrolments,
  };
}
