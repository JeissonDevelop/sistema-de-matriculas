import React, { useEffect, type FormEvent } from "react";
import "./EnrolmentForm.css";
import type { Student } from "../../entities/Student";
import { useEnrolmentViewModel } from "../../viewmodels/EnrolmentViewModel";

interface EnrolmentFormProps {
  chosenProgram: string;
  editingStudent?: Student;
  onStudentChange: (student: Student) => void;
  onCancel: () => void;
}

// Este formulario es donde registramos o editamos estudiantes
// Se resetea solo después de cada registro

function EnrolmentForm(props: EnrolmentFormProps) {
  const nameInputRef = React.useRef<HTMLInputElement>(null);
  const { viewModel, firstName, lastName, welcomeMessage, btnTitle } =
    useEnrolmentViewModel();

  // Cuando el usuario hace submit del formulario\n  
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const submitter = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLInputElement;
    if (!submitter || submitter.value != "Cancelar") {      // Si hizo click en Registrar/Actualizar      
        viewModel.submitForm(props.chosenProgram, (student) => {
        props.onStudentChange(student);
      });\n    } else {\n      // Si hizo click en Cancelar\n      
      viewModel.resetForm();
      props.onCancel();
    }\n    nameInputRef.current?.focus();
    event.preventDefault();
  };

  useEffect(() => {
    if (props.editingStudent) {
      viewModel.loadStudentForEditing(props.editingStudent);
    }
  }, [props.editingStudent, viewModel]);

  return (
    <div className="enrolmentFormContainer">
      <form className="enrolForm" onSubmit={handleSubmit}>
        <h1>Datos del estudiante - {props.chosenProgram}</h1>
        <label>Nombre:</label>
        <input
          type="text"
          name="fname"
          onChange={(event) => viewModel.updateFirstName(event.target.value)}
          ref={nameInputRef}
          value={firstName}
        />
        <br />
        <label>Apellidos:</label>
        <input
          type="text"
          name="lname"
          onChange={(event) => viewModel.updateLastName(event.target.value)}
          value={lastName}
        />
        <br />
        <br />
        <input type="submit" value={btnTitle} />
        <input type="submit" value="Cancelar" />
        <label id="studentMsg" className=" Message">
          {welcomeMessage}
        </label>
      </form>
    </div>
  );
}

export default EnrolmentForm;
