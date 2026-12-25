/**
 * Displays a list of student profiles.
 *
 * @param {Object} props
 * @param {Array<Object>} props.students - Array of student details
 */

import StudentCard from "./StudentCard";

function StudentList({ students }) {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          course={student.course}
          year={student.year}
          email={student.email}
          skills={student.skills}
          interests={student.interests}
          about={student.about}
        />
      ))}
    </div>
  );
}

export default StudentList;