import "./EnrolList.css";
import {
  DetailsList,
  type IColumn,
  Selection,
  SelectionMode,
} from "@fluentui/react/lib/DetailsList";
import { initializeIcons } from "@fluentui/react/lib/Icons";
import type { Student } from "../../entities/Student";
import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";
import { MdEdit, MdDelete } from "react-icons/md";
import { useEnrolListViewModel } from "../../viewmodels/EnrolListViewModel";

initializeIcons(); // requerido por FluentUI

// Este componente muestra la lista de estudiantes matriculados en una tabla
// Permite editar y eliminar alumnos desde aquí

interface EnrolListProps {
  student?: Student;
  onStudentRemoved: (student: Student) => void;
  onStudentEditing: (student: Student) => void;
}

export interface EnrolListRef {
  clearSelection: () => void;
}

const EnrolList = forwardRef<EnrolListRef, EnrolListProps>((props, ref) => {
  const { viewModel, items } = useEnrolListViewModel();
  const selectionRef = useRef<Selection>(new Selection());

  useImperativeHandle(ref, () => ({
    clearSelection: () => {
      selectionRef.current.setAllSelected(false);
    },
  }));

  // Cuando clickeamos el botón de eliminar
  const handleDelete = (item: Student) => {
    viewModel.deleteStudent(item);
    props.onStudentRemoved(item);
  };

  // Cuando clickeamos el lápiz para editar
  const handleEdit = (item: Student) => {
    props.onStudentEditing(item);
  };

  const columns: IColumn[] = [
    {
      key: "fname",
      name: "Nombre",
      fieldName: "firstName",
      minWidth: 230,
      maxWidth: 400,
      isResizable: true,
      flexGrow: 1,
    },
    {
      key: "lname",
      name: "Apellidos",
      fieldName: "lastName",
      minWidth: 230,
      maxWidth: 400,
      isResizable: true,
      flexGrow: 1.5,
    },
    {
      key: "program",
      name: "Estudios",
      fieldName: "program",
      minWidth: 100,
      maxWidth: 120,
      isResizable: true,
    },
    {
      key: "actions",
      name: "Acciones",
      fieldName: "actions",
      minWidth: 120,
      maxWidth: 120,
      isResizable: false,
      onRender: (item: any) => (
        <div>
          <MdEdit
            style={{ cursor: "pointer", marginRight: "10px" }}
            onClick={() => handleEdit(item)}
          />
          <MdDelete
            style={{ cursor: "pointer" }}
            onClick={() => handleDelete(item)}
          />
        </div>
      ),
    },
  ];

  useEffect(() => {
    if (props.student) {
      const result = viewModel.processStudent(props.student);
      // Si es una actualización y cambió el programa, notificar el cambio
      if (result.isUpdate && result.oldStudent) {
        if (result.oldStudent.program !== props.student.program) {
          // Notificar que se removió del programa anterior
          props.onStudentRemoved(result.oldStudent);
        }
      }
    }
  }, [props.student, viewModel]);

  return (
    <div className="enrolList">
      <DetailsList
        items={items}
        columns={columns}
        selection={selectionRef.current}
        selectionMode={SelectionMode.single}
      />
    </div>
  );
});

EnrolList.displayName = "EnrolList";

export default EnrolList;
