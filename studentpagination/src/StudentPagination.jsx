import React, { useState } from "react";

const students = [
  "Student 1", "Student 2", "Student 3", "Student 4", "Student 5",
  "Student 6", "Student 7", "Student 8", "Student 9", "Student 10",
  "Student 11", "Student 12", "Student 13", "Student 14", "Student 15",
  "Student 16", "Student 17", "Student 18", "Student 19", "Student 20",
  "Student 21", "Student 22", "Student 23", "Student 24", "Student 25"
];

function StudentPagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  const lastIndex = currentPage * studentsPerPage;
  const firstIndex = lastIndex - studentsPerPage;

  const currentStudents = students.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(students.length / studentsPerPage);

  const goNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goPrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student List (Page {currentPage})</h2>
      <ul>
        {currentStudents.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>

      <button onClick={goPrev} disabled={currentPage === 1}>
        Previous
      </button>
      <button onClick={goNext} disabled={currentPage === totalPages} style={{ marginLeft: "10px" }}>
        Next
      </button>
    </div>
  );
}

export default StudentPagination;
