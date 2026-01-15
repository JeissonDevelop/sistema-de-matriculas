import { useState, type ChangeEvent, useRef } from "react";
import "./App.css";
import EnrolmentForm from "./components/EnrolmentForm/EnrolmentForm";
import EnrolList, { type EnrolListRef } from "./components/EnrolList/EnrolList";
import type { Student } from "./entities/Student";
import { useAppViewModel } from "./viewmodels/AppViewModel";

// Componente principal de la app
// Maneja el flujo entre el formulario y la lista de estudiantes
function App() {
  const { viewModel, program } = useAppViewModel();
  // Guardamos el estudiante que acaba de registrarse para pasarlo a la lista
  const [student, setStudent] = useState<Student>();
  // Cuando el usuario hace click en editar, guardamos los datos del alumno
  const [editingStudent, setEditingStudent] = useState<Student>();
  const enrolListRef = useRef<EnrolListRef>(null);

  // Cuando cambias entre Grado y Postgrado
  const handleChangeProgram = (event: ChangeEvent<HTMLLIElement>) => {
    viewModel.changeProgram(event.target.value.toString());
  };

  // Cuando un estudiante se registra o se actualiza
  const handleStudentChange = (newStudent: Student) => {
    // Sumamos al contador del programa del estudiante
    if (!newStudent.id) {
      // Es un estudiante nuevo
      viewModel.incrementEnrolments();
    } else {
      // Es una actualización, igual incrementamos
      viewModel.incrementEnrolments();
    }
    setStudent(newStudent);
    enrolListRef.current?.clearSelection();
  };

  // Cuando un estudiante se elimina
  const handleStudentRemoved = (student: Student): void => {
    viewModel.decrementEnrolments(student);
  };

  // Cuando cancelas la edición
  const handleCancelEdit = () => {
    setEditingStudent(undefined);
    enrolListRef.current?.clearSelection();
  };

  return (
    <div className="App">
      <div className="programs">
        <ul className="ulEnrol">
          <li className="parentLabels" onChange={handleChangeProgram}>
            <input type="radio" value="UG" name="programGroup" defaultChecked />
            Grado
            <input type="radio" value="PG" name="programGroup" />
            Postgrado
          </li>
          <li>
            Matriculaciones Actuales ({program}):{" "}
            {viewModel.getSelectedEnrolments()}
          </li>
        </ul>
      </div>
      <EnrolmentForm
        chosenProgram={program}
        onStudentChange={handleStudentChange}
        editingStudent={editingStudent}
        onCancel={handleCancelEdit}
      />
      <br />
      <EnrolList
        ref={enrolListRef}
        student={student}
        onStudentRemoved={handleStudentRemoved}
        onStudentEditing={setEditingStudent}
      />
    </div>
  );
}

export default App;
