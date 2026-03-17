// ===== د شاګردانو معلومات (د ګروپ سره) =====
let students = [
  {
    id: 1,
    firstName: "علی",
    fatherName: "محمد",
    class: "۱۰",
    group: "A",
    studentId: "۲۴۵۶",
  },
  {
    id: 2,
    firstName: "فاطمه",
    fatherName: "کریم",
    class: "۹",
    group: "B",
    studentId: "۲۴۸۹",
  },
  {
    id: 3,
    firstName: "احمد",
    fatherName: "حسن",
    class: "۱۱",
    group: "A",
    studentId: "۲۵۰۱",
  },
  {
    id: 4,
    firstName: "زهرا",
    fatherName: "رحمان",
    class: "۸",
    group: "C",
    studentId: "۲۵۱۵",
  },
  {
    id: 5,
    firstName: "محمد",
    fatherName: "عمر",
    class: "۷",
    group: "A",
    studentId: "۲۵۲۰",
  },
  {
    id: 6,
    firstName: "حسین",
    fatherName: "علی",
    class: "۱۰",
    group: "B",
    studentId: "۲۵۳۰",
  },
  {
    id: 7,
    firstName: "کریم",
    fatherName: "احمد",
    class: "۱۲",
    group: "D",
    studentId: "۲۵۴۰",
  },
];

// ===== د استادانو معلومات =====
let teachers = [
  {
    id: 1,
    firstName: "احمد",
    lastName: "کریم",
    fatherName: "محمد",
    phone: "۰۷۸۶۱۲۳۴۵۶",
  },
  {
    id: 2,
    firstName: "محمد",
    lastName: "حسن",
    fatherName: "علی",
    phone: "۰۷۸۹۸۷۶۵۴۳",
  },
  {
    id: 3,
    firstName: "زهرا",
    lastName: "رحمانی",
    fatherName: "رحمان",
    phone: "۰۷۷۱۲۳۴۵۶۷",
  },
  {
    id: 4,
    firstName: "فاطمه",
    lastName: "کریمی",
    fatherName: "حسین",
    phone: "۰۷۸۸۸۸۸۸۸۸",
  },
];

// ===== د کارمندانو معلومات =====
let employees = [
  {
    id: 1,
    firstName: "کریم",
    fatherName: "احمد",
    job: "منشي",
    phone: "۰۷۸۸۸۸۸۸۸۸",
  },
  {
    id: 2,
    firstName: "حسن",
    fatherName: "محمد",
    job: "مالي مدیر",
    phone: "۰۷۸۹۹۹۹۹۹۹",
  },
  {
    id: 3,
    firstName: "رحمان",
    fatherName: "علی",
    job: "سرپرست",
    phone: "۰۷۷۷۷۷۷۷۷۷",
  },
];

// ===== د حاضری معلومات =====
let attendance = [
  // شاګردان
  {
    id: 1,
    type: "student",
    personId: 1,
    year: "۱۴۰۳",
    month: "وری",
    present: 22,
    absent: 2,
  },
  {
    id: 2,
    type: "student",
    personId: 2,
    year: "۱۴۰۳",
    month: "وری",
    present: 20,
    absent: 4,
  },
  {
    id: 3,
    type: "student",
    personId: 3,
    year: "۱۴۰۳",
    month: "وری",
    present: 24,
    absent: 0,
  },
  {
    id: 8,
    type: "student",
    personId: 4,
    year: "۱۴۰۳",
    month: "وری",
    present: 21,
    absent: 3,
  },
  {
    id: 9,
    type: "student",
    personId: 5,
    year: "۱۴۰۳",
    month: "وری",
    present: 19,
    absent: 5,
  },

  // استادان
  {
    id: 4,
    type: "teacher",
    personId: 1,
    year: "۱۴۰۳",
    month: "وری",
    present: 22,
    absent: 2,
  },
  {
    id: 5,
    type: "teacher",
    personId: 2,
    year: "۱۴۰۳",
    month: "وری",
    present: 23,
    absent: 1,
  },

  // کارمندان
  {
    id: 6,
    type: "employee",
    personId: 1,
    year: "۱۴۰۳",
    month: "وری",
    present: 24,
    absent: 0,
  },
  {
    id: 7,
    type: "employee",
    personId: 2,
    year: "۱۴۰۳",
    month: "وری",
    present: 22,
    absent: 2,
  },
];

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 10;
let currentTab = "students";

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  updateTodayDate();
  updateStats();
  displayAttendance();
});

// ===== د نن ورځ نیټه تازه کول =====
function updateTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  const solarYear = year - 621;

  document.getElementById("todayDate").innerHTML =
    `${solarYear}/${month}/${day}`;
}

// ===== د حاضری ښودل =====
function displayAttendance() {
  if (currentTab === "students") {
    displayStudentsAttendance();
  } else if (currentTab === "teachers") {
    displayTeachersAttendance();
  } else if (currentTab === "employees") {
    displayEmployeesAttendance();
  }
}

// ===== د شاګردانو د حاضری ښودل =====
function displayStudentsAttendance() {
  const tbody = document.getElementById("studentsAttendanceBody");
  if (!tbody) return;

  const year = document.getElementById("yearFilter").value;
  const month = document.getElementById("monthFilter").value;
  const classFilter = document.getElementById("classFilter").value;
  const groupFilter = document.getElementById("groupFilter").value;

  let filteredStudents = students;
  if (classFilter) {
    filteredStudents = filteredStudents.filter((s) => s.class === classFilter);
  }
  if (groupFilter) {
    filteredStudents = filteredStudents.filter((s) => s.group === groupFilter);
  }

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedStudents = filteredStudents.slice(start, end);

  tbody.innerHTML = "";

  if (paginatedStudents.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="11" class="empty-table"><i class="fas fa-calendar-check"></i><br>هیڅ معلومات نشته</td></tr>';
    return;
  }

  paginatedStudents.forEach((student) => {
    const attendanceRecord = attendance.find(
      (a) =>
        a.type === "student" &&
        a.personId === student.id &&
        a.year === year &&
        a.month === month,
    );

    const present = attendanceRecord ? attendanceRecord.present : 0;
    const absent = attendanceRecord ? attendanceRecord.absent : 0;
    const total = present + absent;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${student.firstName}</td>
            <td>${student.fatherName}</td>
            <td>${student.studentId}</td>
            <td>${student.class}</td>
            <td>${student.group}</td>
            <td>${year}</td>
            <td>${month}</td>
            <td>${present}</td>
            <td>${absent}</td>
            <td>
                ${percentage}%
                <div class="percentage-bar">
                    <div class="percentage-fill" style="width: ${percentage}%"></div>
                </div>
            </td>
            <td>
                <button class="action-btn edit-attendance-btn" onclick="editAttendance('student', ${student.id})" title="سمول">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn print-attendance-btn" onclick="printAttendance('student', ${student.id})" title="چاپ">
                    <i class="fas fa-print"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });

  updatePagination(filteredStudents.length);
}

// ===== د استادانو د حاضری ښودل =====
function displayTeachersAttendance() {
  const tbody = document.getElementById("teachersAttendanceBody");
  if (!tbody) return;

  const year = document.getElementById("yearFilter").value;
  const month = document.getElementById("monthFilter").value;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedTeachers = teachers.slice(start, end);

  tbody.innerHTML = "";

  if (paginatedTeachers.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="10" class="empty-table"><i class="fas fa-calendar-check"></i><br>هیڅ معلومات نشته</td></tr>';
    return;
  }

  paginatedTeachers.forEach((teacher) => {
    const attendanceRecord = attendance.find(
      (a) =>
        a.type === "teacher" &&
        a.personId === teacher.id &&
        a.year === year &&
        a.month === month,
    );

    const present = attendanceRecord ? attendanceRecord.present : 0;
    const absent = attendanceRecord ? attendanceRecord.absent : 0;
    const total = present + absent;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${teacher.firstName}</td>
            <td>${teacher.lastName}</td>
            <td>${teacher.fatherName}</td>
            <td>${teacher.phone}</td>
            <td>${year}</td>
            <td>${month}</td>
            <td>${present}</td>
            <td>${absent}</td>
            <td>
                ${percentage}%
                <div class="percentage-bar">
                    <div class="percentage-fill" style="width: ${percentage}%"></div>
                </div>
            </td>
            <td>
                <button class="action-btn edit-attendance-btn" onclick="editAttendance('teacher', ${teacher.id})" title="سمول">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn print-attendance-btn" onclick="printAttendance('teacher', ${teacher.id})" title="چاپ">
                    <i class="fas fa-print"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });

  updatePagination(teachers.length);
}

// ===== د کارمندانو د حاضری ښودل =====
function displayEmployeesAttendance() {
  const tbody = document.getElementById("employeesAttendanceBody");
  if (!tbody) return;

  const year = document.getElementById("yearFilter").value;
  const month = document.getElementById("monthFilter").value;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedEmployees = employees.slice(start, end);

  tbody.innerHTML = "";

  if (paginatedEmployees.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="10" class="empty-table"><i class="fas fa-calendar-check"></i><br>هیڅ معلومات نشته</td></tr>';
    return;
  }

  paginatedEmployees.forEach((employee) => {
    const attendanceRecord = attendance.find(
      (a) =>
        a.type === "employee" &&
        a.personId === employee.id &&
        a.year === year &&
        a.month === month,
    );

    const present = attendanceRecord ? attendanceRecord.present : 0;
    const absent = attendanceRecord ? attendanceRecord.absent : 0;
    const total = present + absent;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${employee.firstName}</td>
            <td>${employee.fatherName}</td>
            <td>${employee.job}</td>
            <td>${employee.phone}</td>
            <td>${year}</td>
            <td>${month}</td>
            <td>${present}</td>
            <td>${absent}</td>
            <td>
                ${percentage}%
                <div class="percentage-bar">
                    <div class="percentage-fill" style="width: ${percentage}%"></div>
                </div>
            </td>
            <td>
                <button class="action-btn edit-attendance-btn" onclick="editAttendance('employee', ${employee.id})" title="سمول">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn print-attendance-btn" onclick="printAttendance('employee', ${employee.id})" title="چاپ">
                    <i class="fas fa-print"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });

  updatePagination(employees.length);
}

// ===== د مخونو شمېر تازه کول =====
function updatePagination(total) {
  const start = total === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const end = Math.min(start + rowsPerPage - 1, total);

  const pageInfo = document.getElementById("pageInfo");
  if (pageInfo) {
    pageInfo.innerHTML =
      total === 0 ? "۰ - ۰ له ۰" : `${start} - ${end} له ${total}`;
  }
}

// ===== مخونو حرکت =====
function nextPage() {
  let total = 0;
  if (currentTab === "students") {
    total = students.length;
  } else if (currentTab === "teachers") {
    total = teachers.length;
  } else if (currentTab === "employees") {
    total = employees.length;
  }

  const totalPages = Math.ceil(total / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayAttendance();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayAttendance();
  }
}

// ===== د ټب بدلول =====
function switchTab(tab) {
  currentTab = tab;
  currentPage = 1;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  document.getElementById(tab + "TabBtn").classList.add("active");

  document.querySelectorAll(".tab-content").forEach((content) => {
    content.style.display = "none";
  });
  document.getElementById(tab + "Section").style.display = "block";

  displayAttendance();
}

// ===== د حاضری مودال پرانیستل =====
function openAttendanceModal() {
  document.getElementById("attendanceModal").classList.add("active");
  document.getElementById("modalClassFilter").value = "";
  document.getElementById("modalGroupFilter").value = "";
  loadAttendanceList();
}

// ===== د حاضری لیست بارول =====
function loadAttendanceList() {
  const type = document.getElementById("attendanceType").value;
  const year = document.getElementById("modalYear").value;
  const month = document.getElementById("modalMonth").value;
  const classFilter = document.getElementById("modalClassFilter").value;
  const groupFilter = document.getElementById("modalGroupFilter").value;
  const listContainer = document.getElementById("attendanceList");

  let html =
    "<table><thead><tr><th>نوم</th><th>اساس نمبر</th><th>صنف</th><th>ګروپ</th><th>حاضر</th><th>غیر حاضر</th></tr></thead><tbody>";

  if (type === "students") {
    let filteredStudents = students;
    if (classFilter) {
      filteredStudents = filteredStudents.filter(
        (s) => s.class === classFilter,
      );
    }
    if (groupFilter) {
      filteredStudents = filteredStudents.filter(
        (s) => s.group === groupFilter,
      );
    }

    filteredStudents.forEach((person) => {
      const existing = attendance.find(
        (a) =>
          a.type === "student" &&
          a.personId === person.id &&
          a.year === year &&
          a.month === month,
      );

      html += `
                <tr>
                    <td>${person.firstName} ${person.fatherName}</td>
                    <td>${person.studentId}</td>
                    <td>${person.class}</td>
                    <td>${person.group}</td>
                    <td><input type="number" id="present_${type}_${person.id}" value="${existing ? existing.present : 0}" min="0" max="31" class="attendance-input"></td>
                    <td><input type="number" id="absent_${type}_${person.id}" value="${existing ? existing.absent : 0}" min="0" max="31" class="attendance-input"></td>
                </tr>
            `;
    });
  } else if (type === "teachers") {
    teachers.forEach((person) => {
      const existing = attendance.find(
        (a) =>
          a.type === "teacher" &&
          a.personId === person.id &&
          a.year === year &&
          a.month === month,
      );

      html += `
                <tr>
                    <td>${person.firstName} ${person.lastName}</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td><input type="number" id="present_${type}_${person.id}" value="${existing ? existing.present : 0}" min="0" max="31" class="attendance-input"></td>
                    <td><input type="number" id="absent_${type}_${person.id}" value="${existing ? existing.absent : 0}" min="0" max="31" class="attendance-input"></td>
                </tr>
            `;
    });
  } else if (type === "employees") {
    employees.forEach((person) => {
      const existing = attendance.find(
        (a) =>
          a.type === "employee" &&
          a.personId === person.id &&
          a.year === year &&
          a.month === month,
      );

      html += `
                <tr>
                    <td>${person.firstName} ${person.fatherName}</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td><input type="number" id="present_${type}_${person.id}" value="${existing ? existing.present : 0}" min="0" max="31" class="attendance-input"></td>
                    <td><input type="number" id="absent_${type}_${person.id}" value="${existing ? existing.absent : 0}" min="0" max="31" class="attendance-input"></td>
                </tr>
            `;
    });
  }

  html += "</tbody></table>";
  listContainer.innerHTML = html;
}

// ===== د حاضری ثبتول =====
function saveAttendance() {
  const type = document.getElementById("attendanceType").value;
  const year = document.getElementById("modalYear").value;
  const month = document.getElementById("modalMonth").value;
  const classFilter = document.getElementById("modalClassFilter").value;
  const groupFilter = document.getElementById("modalGroupFilter").value;

  let personList =
    type === "students" ? students : type === "teachers" ? teachers : employees;
  let typeName =
    type === "students"
      ? "student"
      : type === "teachers"
        ? "teacher"
        : "employee";

  if (type === "students") {
    personList = students;
    if (classFilter) {
      personList = personList.filter((s) => s.class === classFilter);
    }
    if (groupFilter) {
      personList = personList.filter((s) => s.group === groupFilter);
    }
  }

  let hasError = false;

  personList.forEach((person) => {
    const presentInput = document.getElementById(
      `present_${type}_${person.id}`,
    );
    const absentInput = document.getElementById(`absent_${type}_${person.id}`);

    if (presentInput && absentInput) {
      const present = parseInt(presentInput.value) || 0;
      const absent = parseInt(absentInput.value) || 0;

      if (present + absent > 31) {
        showMessage(
          "error",
          `د ${person.firstName} لپاره مجموعه له ۳۱ زیاته ده`,
        );
        hasError = true;
        return;
      }

      const existingIndex = attendance.findIndex(
        (a) =>
          a.type === typeName &&
          a.personId === person.id &&
          a.year === year &&
          a.month === month,
      );

      if (existingIndex !== -1) {
        attendance[existingIndex].present = present;
        attendance[existingIndex].absent = absent;
      } else {
        attendance.push({
          id: attendance.length + 1,
          type: typeName,
          personId: person.id,
          year: year,
          month: month,
          present: present,
          absent: absent,
        });
      }
    }
  });

  if (!hasError) {
    closeModal("attendanceModal");
    displayAttendance();
    updateStats();
    showMessage("success", "حاضری په بریالیتوب سره ثبت شوه!");
  }
}

// ===== فلتر =====
function filterAttendance() {
  currentPage = 1;
  displayAttendance();
}

// ===== لټون =====
function searchAttendance() {
  // د لټون فعالیت
  displayAttendance();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("yearFilter").value = "۱۴۰۳";
  document.getElementById("monthFilter").value = "وری";
  document.getElementById("classFilter").value = "";
  document.getElementById("groupFilter").value = "";

  filterAttendance();
}

// ===== د حاضری سمول =====
function editAttendance(type, id) {
  openAttendanceModal();
  document.getElementById("attendanceType").value = type + "s";
  loadAttendanceList();
}

// ===== د حاضری چاپ =====
function printAttendance(type, id) {
  showMessage("info", "د چاپ فعالیت به ډیر ژر اضافه شي");
}

// ===== د برخې راپور چاپ =====
function printSectionReport(section) {
  const year = document.getElementById("yearFilter").value;
  const month = document.getElementById("monthFilter").value;

  let title = "";
  let tableRows = "";

  if (section === "students") {
    title = "شاګردان";
    const classFilter = document.getElementById("classFilter").value;
    const groupFilter = document.getElementById("groupFilter").value;

    let filteredStudents = students;
    if (classFilter) {
      filteredStudents = filteredStudents.filter(
        (s) => s.class === classFilter,
      );
    }
    if (groupFilter) {
      filteredStudents = filteredStudents.filter(
        (s) => s.group === groupFilter,
      );
    }

    filteredStudents.forEach((student) => {
      const attendanceRecord = attendance.find(
        (a) =>
          a.type === "student" &&
          a.personId === student.id &&
          a.year === year &&
          a.month === month,
      );

      const present = attendanceRecord ? attendanceRecord.present : 0;
      const absent = attendanceRecord ? attendanceRecord.absent : 0;

      tableRows += `
                <tr>
                    <td>${student.firstName}</td>
                    <td>${student.fatherName}</td>
                    <td>${student.studentId}</td>
                    <td>${student.class}</td>
                    <td>${student.group}</td>
                    <td>${present}</td>
                    <td>${absent}</td>
                </tr>
            `;
    });
  } else if (section === "teachers") {
    title = "استادان";
    teachers.forEach((teacher) => {
      const attendanceRecord = attendance.find(
        (a) =>
          a.type === "teacher" &&
          a.personId === teacher.id &&
          a.year === year &&
          a.month === month,
      );

      const present = attendanceRecord ? attendanceRecord.present : 0;
      const absent = attendanceRecord ? attendanceRecord.absent : 0;

      tableRows += `
                <tr>
                    <td>${teacher.firstName} ${teacher.lastName}</td>
                    <td>${teacher.fatherName}</td>
                    <td>${teacher.phone}</td>
                    <td>-</td>
                    <td>-</td>
                    <td>${present}</td>
                    <td>${absent}</td>
                </tr>
            `;
    });
  } else if (section === "employees") {
    title = "کارمندان";
    employees.forEach((employee) => {
      const attendanceRecord = attendance.find(
        (a) =>
          a.type === "employee" &&
          a.personId === employee.id &&
          a.year === year &&
          a.month === month,
      );

      const present = attendanceRecord ? attendanceRecord.present : 0;
      const absent = attendanceRecord ? attendanceRecord.absent : 0;

      tableRows += `
                <tr>
                    <td>${employee.firstName}</td>
                    <td>${employee.fatherName}</td>
                    <td>${employee.job}</td>
                    <td>${employee.phone}</td>
                    <td>-</td>
                    <td>${present}</td>
                    <td>${absent}</td>
                </tr>
            `;
    });
  }

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د ${title} حاضری راپور</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 40px; }
            .header { text-align: center; margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #4facfe; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; text-align: center; }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>د ${title} حاضری راپور</h1>
            <h2>${month} ${year}</h2>
        </div>
        
        <table>
            <thead>
                <tr>
                    <th>نوم</th>
                    <th>پلار نوم</th>
                    <th>اساس نمبر</th>
                    <th>صنف</th>
                    <th>ګروپ</th>
                    <th>حاضر</th>
                    <th>غیر حاضر</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
            </tbody>
        </table>
    </body>
    </html>
    `);
  printWindow.document.close();
  printWindow.print();
}

// ===== د راپور چاپ =====
function printReport() {
  printSectionReport(currentTab);
}

// ===== احصایې تازه کول =====
function updateStats() {
  document.getElementById("totalStudents").innerHTML = students.length;
  document.getElementById("totalTeachers").innerHTML = teachers.length;
  document.getElementById("totalEmployees").innerHTML = employees.length;

  // د نن ورځې فیصدي
  const today = new Date();
  const year = (today.getFullYear() - 621).toString();
  const monthIndex = today.getMonth();
  const months = [
    "وری",
    "غويی",
    "غبرګولی",
    "چنګاښ",
    "زمري",
    "وږی",
    "تله",
    "لړم",
    "لیندۍ",
    "مرغومی",
    "سلواغه",
    "کب",
  ];
  const month = months[monthIndex];

  const todayAttendance = attendance.filter(
    (a) => a.year === year && a.month === month,
  );
  const totalPresent = todayAttendance.reduce((sum, a) => sum + a.present, 0);
  const totalPeople = students.length + teachers.length + employees.length;
  const percentage =
    totalPeople > 0 ? Math.round((totalPresent / (totalPeople * 24)) * 100) : 0;

  document.getElementById("todayPercentage").innerHTML = percentage + "%";
}

// ===== مودال بندول =====
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}

// ===== د پیغام ښودل =====
function showMessage(type, text) {
  const messageDiv = document.createElement("div");
  messageDiv.className =
    type === "success" ? "success-message" : "error-message";
  messageDiv.style.cssText = `
        background: ${type === "success" ? "linear-gradient(135deg, #d4edda, #c3e6cb)" : "linear-gradient(135deg, #f8d7da, #f5c6cb)"};
        color: ${type === "success" ? "#155724" : "#721c24"};
        padding: 12px 20px;
        border-radius: 8px;
        margin-bottom: 20px;
        text-align: center;
        border-right: 4px solid ${type === "success" ? "#00b09b" : "#f55"};
    `;
  messageDiv.innerHTML = `<i class="fas ${type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}"></i> ${text}`;

  const mainContent = document.querySelector(".main-content");
  if (mainContent) {
    mainContent.insertBefore(messageDiv, mainContent.firstChild);
  }

  setTimeout(() => messageDiv.remove(), 3000);
}
