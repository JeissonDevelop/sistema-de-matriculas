import { useState } from "react";
import type { Student } from "../entities/Student";

// Este ViewModel maneja la lógica del formulario de matriculación
// Guarda los datos del estudiante que está siendo registrado o editado
export class EnrolmentViewModel {
  private firstName: string = "";
  private lastName: string = "";
  private welcomeMessage: string = "";
  private btnTitle: string = "Registrar";
  private editingStudentID?: string;
  private setFirstNameState: (value: string) => void;
  private setLastNameState: (value: string) => void;
  private setWelcomeMessageState: (value: string) => void;
  private setBtnTitleState: (value: string) => void;
  private setEditingStudentIDState: (value: string | undefined) => void;

  constructor(
    setFirstName: (value: string) => void,
    setLastName: (value: string) => void,
    setWelcomeMessage: (value: string) => void,
    setBtnTitle: (value: string) => void,
    setEditingStudentID: (value: string | undefined) => void
  ) {
    this.setFirstNameState = setFirstName;
    this.setLastNameState = setLastName;
    this.setWelcomeMessageState = setWelcomeMessage;
    this.setBtnTitleState = setBtnTitle;
    this.setEditingStudentIDState = setEditingStudentID;
  }

  getFirstName(): string {
    return this.firstName;
  }

  getLastName(): string {
    return this.lastName;
  }

  getWelcomeMessage(): string {
    return this.welcomeMessage;
  }

  getBtnTitle(): string {
    return this.btnTitle;
  }

  getEditingStudentID(): string | undefined {
    return this.editingStudentID;
  }

  updateFirstName(value: string): void {
    this.firstName = value;
    this.setFirstNameState(value);
  }

  updateLastName(value: string): void {
    this.lastName = value;
    this.setLastNameState(value);
  }

  // Cuando hacemos click en editar, cargamos los datos del estudiante en el formulario
  loadStudentForEditing(student: Student): void {
    this.editingStudentID = student.id;
    this.firstName = student.firstName;
    this.lastName = student.lastName;
    this.btnTitle = "Actualizar";

    this.setEditingStudentIDState(student.id);
    this.setFirstNameState(student.firstName);
    this.setLastNameState(student.lastName);
    this.setBtnTitleState("Actualizar");
  }

  createStudent(program: string): Student {
    const student: Student = {
      id: this.editingStudentID,
      firstName: this.firstName,
      lastName: this.lastName,
      program: program,
    };
    return student;
  }

  // Al hacer submit, mostramos un mensaje de bienvenida y creamos/actualizamos el estudiante
  submitForm(program: string, onSuccess: (student: Student) => void): void {
    this.welcomeMessage = `Bienvenido/a, ${this.firstName} ${this.lastName}!`;
    this.setWelcomeMessageState(this.welcomeMessage);

    const student = this.createStudent(program);
    onSuccess(student);

    this.resetForm();
  }

  resetForm(): void {
    this.editingStudentID = undefined;
    this.firstName = "";
    this.lastName = "";
    this.btnTitle = "Registrar";

    this.setEditingStudentIDState(undefined);
    this.setFirstNameState("");
    this.setLastNameState("");
    this.setBtnTitleState("Registrar");
  }
}

export function useEnrolmentViewModel() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [btnTitle, setBtnTitle] = useState("Registrar");
  const [editingStudentID, setEditingStudentID] = useState<string>();
  const [viewModel] = useState(
    () =>
      new EnrolmentViewModel(
        setFirstName,
        setLastName,
        setWelcomeMessage,
        setBtnTitle,
        setEditingStudentID
      )
  );

  return {
    viewModel,
    firstName,
    lastName,
    welcomeMessage,
    btnTitle,
    editingStudentID,
  };
}
