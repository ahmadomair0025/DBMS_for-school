// ===== د شاګردانو معلومات (د صنف او ګروپ سره) =====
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
];

// ===== د نمرې معلومات =====
let scores = [
  // علی احمد - ۶ مضامین - ۲ ناکام (مشروط)
  {
    id: 1,
    studentId: 1,
    subject: "ریاضی",
    score40: 35,
    score60: 55,
    totalScore: 90,
  },
  {
    id: 2,
    studentId: 1,
    subject: "فزیک",
    score40: 32,
    score60: 48,
    totalScore: 80,
  },
  {
    id: 3,
    studentId: 1,
    subject: "کیمیا",
    score40: 28,
    score60: 42,
    totalScore: 70,
  },
  {
    id: 4,
    studentId: 1,
    subject: "بیولوژی",
    score40: 15,
    score60: 20,
    totalScore: 35,
  },
  {
    id: 5,
    studentId: 1,
    subject: "پښتو",
    score40: 38,
    score60: 58,
    totalScore: 96,
  },
  {
    id: 6,
    studentId: 1,
    subject: "انګلیسي",
    score40: 12,
    score60: 18,
    totalScore: 30,
  },

  // فاطمه کریم - ۵ مضامین - ۳ ناکام (ناکام)
  {
    id: 7,
    studentId: 2,
    subject: "ریاضی",
    score40: 10,
    score60: 15,
    totalScore: 25,
  },
  {
    id: 8,
    studentId: 2,
    subject: "فزیک",
    score40: 38,
    score60: 55,
    totalScore: 93,
  },
  {
    id: 9,
    studentId: 2,
    subject: "کیمیا",
    score40: 8,
    score60: 12,
    totalScore: 20,
  },
  {
    id: 10,
    studentId: 2,
    subject: "بیولوژی",
    score40: 5,
    score60: 10,
    totalScore: 15,
  },
  {
    id: 11,
    studentId: 2,
    subject: "پښتو",
    score40: 40,
    score60: 60,
    totalScore: 100,
  },

  // احمد حسن - ۴ مضامین - ټول پاس (پاس)
  {
    id: 12,
    studentId: 3,
    subject: "ریاضی",
    score40: 30,
    score60: 50,
    totalScore: 80,
  },
  {
    id: 13,
    studentId: 3,
    subject: "فزیک",
    score40: 28,
    score60: 45,
    totalScore: 73,
  },
  {
    id: 14,
    studentId: 3,
    subject: "کیمیا",
    score40: 32,
    score60: 52,
    totalScore: 84,
  },
  {
    id: 15,
    studentId: 3,
    subject: "بیولوژی",
    score40: 35,
    score60: 55,
    totalScore: 90,
  },
];

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 5;
let currentEditId = null;

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  populateStudentsDatalist();
  displayStudentSummaries();
  updateStats();

  // د نمرې اتومات محاسبه
  const score40Input = document.getElementById("score40");
  const score60Input = document.getElementById("score60");
  const totalScoreInput = document.getElementById("totalScore");

  if (score40Input && score60Input && totalScoreInput) {
    function calculateTotal() {
      const score40 = parseInt(score40Input.value) || 0;
      const score60 = parseInt(score60Input.value) || 0;
      const total = score40 + score60;
      totalScoreInput.value = total;
    }
    score40Input.addEventListener("input", calculateTotal);
    score60Input.addEventListener("input", calculateTotal);
  }

  // د شاګرد د نوم د بدلون سره د صنف او ګروپ اتومات ډکول (اختیاري)
  const studentNameInput = document.getElementById("studentName");
  const classNameInput = document.getElementById("className");
  const studentGroupInput = document.getElementById("studentGroup");
  const studentIdInput = document.getElementById("studentId");

  if (
    studentNameInput &&
    classNameInput &&
    studentGroupInput &&
    studentIdInput
  ) {
    studentNameInput.addEventListener("input", function () {
      const studentName = this.value.trim();

      if (studentName === "") {
        // که نوم خالي وي، هیڅ بدلون نه راځي
        return;
      }

      const student = students.find((s) => {
        const fullName = s.firstName + " " + s.fatherName;
        return (
          fullName.includes(studentName) || s.studentId.includes(studentName)
        );
      });

      if (student) {
        classNameInput.value = student.class;
        studentGroupInput.value = student.group;
        studentIdInput.value = student.id;
      } else {
        // که شاګرد ونه موندل شي، خالي نه کوو ځکه چې کارن کولی شي په لاسي ډول ولیکي
        studentIdInput.value = "";
      }
    });
  }
});

// ===== د شاګردانو لیست په datalist کې ډکول =====
function populateStudentsDatalist() {
  const studentsList = document.getElementById("studentsList");
  if (studentsList) {
    studentsList.innerHTML = "";
    students.forEach((student) => {
      const option = document.createElement("option");
      option.value = `${student.firstName} ${student.fatherName} - ${student.studentId}`;
      studentsList.appendChild(option);
    });
  }
}

// ===== د شاګرد لټون =====
function searchStudent() {
  const searchTerm = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  if (searchTerm === "") {
    document.getElementById("studentResultCard").style.display = "none";
    return;
  }

  const student = students.find(
    (s) =>
      s.firstName.toLowerCase().includes(searchTerm) ||
      s.fatherName.toLowerCase().includes(searchTerm) ||
      s.studentId.includes(searchTerm),
  );

  if (student) {
    displayStudentResults(student.id);
  } else {
    showMessage("error", "هیڅ شاګرد ونه موندل شو");
    document.getElementById("studentResultCard").style.display = "none";
  }
}

// ===== د شاګرد د نتایجو ښودل =====
function displayStudentResults(studentId) {
  const student = students.find((s) => s.id === studentId);
  if (!student) return;

  const studentScores = scores.filter((s) => s.studentId === studentId);

  if (studentScores.length === 0) {
    showMessage("info", "د دې شاګرد لپاره نمرې نه دي ثبت شوې");
    document.getElementById("studentResultCard").style.display = "none";
    return;
  }

  const failedSubjects = studentScores.filter((s) => s.totalScore < 40).length;
  let overallResult = "";
  let badgeClass = "";

  if (failedSubjects === 0) {
    overallResult = "پاس";
    badgeClass = "badge-pass";
  } else if (failedSubjects <= 3) {
    overallResult = "مشروط";
    badgeClass = "badge-conditional";
  } else {
    overallResult = "ناکام";
    badgeClass = "badge-fail";
  }

  const totalScoreSum = studentScores.reduce((sum, s) => sum + s.totalScore, 0);
  const averageScore = Math.round(totalScoreSum / studentScores.length);

  let subjectsHtml = "";
  studentScores.forEach((score) => {
    let subjectClass = "subject-score-card";
    if (score.totalScore >= 40) {
      subjectClass += " pass";
    } else {
      subjectClass += " fail";
    }

    subjectsHtml += `
            <div class="${subjectClass}">
                <div class="subject-name">${score.subject}</div>
                <div class="scores">
                    <div class="score-item">
                        <span class="score-label">څلورنیم</span>
                        <span class="score-value">${score.score40}</span>
                    </div>
                    <div class="score-item">
                        <span class="score-label">فاینل</span>
                        <span class="score-value">${score.score60}</span>
                    </div>
                </div>
                <div class="subject-total">
                    <span class="score-label">ټوله نمره</span>
                    <span class="total-value ${score.totalScore >= 40 ? "result-pass" : "result-fail"}">${score.totalScore}</span>
                </div>
                <div class="subject-result ${score.totalScore >= 40 ? "result-pass" : "result-fail"}">
                    ${score.totalScore >= 40 ? "پاس" : "ناکام"}
                </div>
            </div>
        `;
  });

  const cardHtml = `
        <div class="student-header">
            <div class="student-info">
                <h2>${student.firstName} ${student.fatherName}</h2>
                <p>اساس نمبر: ${student.studentId} | صنف: ${student.class} - ګروپ ${student.group}</p>
            </div>
            <div class="student-badge ${badgeClass}">${overallResult}</div>
        </div>
        
        <div class="subjects-grid">
            ${subjectsHtml}
        </div>
        
        <div class="student-total">
            <div class="total-item">
                <span class="total-label">ټول مضامین</span>
                <span class="total-value">${studentScores.length}</span>
            </div>
            <div class="total-item">
                <span class="total-label">ناکام مضامین</span>
                <span class="total-value result-fail">${failedSubjects}</span>
            </div>
            <div class="total-item">
                <span class="total-label">ټولټال نمرې</span>
                <span class="total-value">${totalScoreSum}</span>
            </div>
            <div class="total-item">
                <span class="total-label">منځنۍ نمره</span>
                <span class="total-value">${averageScore}</span>
            </div>
        </div>
    `;

  const cardContainer = document.getElementById("studentResultCard");
  cardContainer.innerHTML = cardHtml;
  cardContainer.style.display = "block";
}

// ===== د شاګردانو د پایلو لنډیز ښودل =====
function displayStudentSummaries() {
  const tbody = document.getElementById("resultsTableBody");
  if (!tbody) return;

  const classFilter = document.getElementById("classFilter").value;
  const groupFilter = document.getElementById("groupFilter").value;
  const yearFilter = document.getElementById("yearFilter").value;
  const resultFilter = document.getElementById("resultFilter").value;

  let filteredStudents = students;
  if (classFilter) {
    filteredStudents = filteredStudents.filter((s) => s.class === classFilter);
  }
  if (groupFilter) {
    filteredStudents = filteredStudents.filter((s) => s.group === groupFilter);
  }

  const studentSummaries = filteredStudents
    .map((student) => {
      const studentScores = scores.filter((s) => s.studentId === student.id);
      if (studentScores.length === 0) return null;

      if (yearFilter) {
        // دلته به د کال فلتر تطبیق شي (که اړتیا وي)
      }

      const subjectCount = studentScores.length;
      const totalScore = studentScores.reduce(
        (sum, s) => sum + s.totalScore,
        0,
      );
      const averageScore = Math.round(totalScore / subjectCount);
      const failedCount = studentScores.filter((s) => s.totalScore < 40).length;

      let result = "";
      if (failedCount === 0) result = "پاس";
      else if (failedCount <= 3) result = "مشروط";
      else result = "ناکام";

      if (resultFilter && result !== resultFilter) return null;

      return {
        student: student,
        subjectCount: subjectCount,
        totalScore: totalScore,
        averageScore: averageScore,
        failedCount: failedCount,
        result: result,
      };
    })
    .filter((s) => s !== null);

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedSummaries = studentSummaries.slice(start, end);

  tbody.innerHTML = "";

  if (paginatedSummaries.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="10" class="empty-table"><i class="fas fa-chart-line"></i><br>هیڅ نمرې نه دي ثبت شوې</td></tr>';
    return;
  }

  paginatedSummaries.forEach((summary) => {
    let resultClass = "";
    if (summary.result === "پاس") resultClass = "result-pass";
    else if (summary.result === "ناکام") resultClass = "result-fail";
    else if (summary.result === "مشروط") resultClass = "result-conditional";

    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${summary.student.firstName}</td>
            <td>${summary.student.fatherName}</td>
            <td>${summary.student.studentId}</td>
            <td>${summary.student.class}</td>
            <td>${summary.student.group}</td>
            <td>${summary.subjectCount}</td>
            <td>${summary.totalScore}</td>
            <td>${summary.averageScore}</td>
            <td><span class="${resultClass}">${summary.result}</span></td>
            <td>
                <button class="action-btn view-result-btn" onclick="displayStudentResults(${summary.student.id})" title="کتل">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn print-result-btn" onclick="printStudentResults(${summary.student.id})" title="چاپ">
                    <i class="fas fa-print"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });

  updatePagination(studentSummaries.length);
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
  const classFilter = document.getElementById("classFilter").value;
  const groupFilter = document.getElementById("groupFilter").value;
  let filteredStudents = students;
  if (classFilter)
    filteredStudents = filteredStudents.filter((s) => s.class === classFilter);
  if (groupFilter)
    filteredStudents = filteredStudents.filter((s) => s.group === groupFilter);

  const studentSummaries = filteredStudents
    .map((s) => ({
      student: s,
      subjectCount: scores.filter((score) => score.studentId === s.id).length,
    }))
    .filter((s) => s.subjectCount > 0);

  const totalPages = Math.ceil(studentSummaries.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayStudentSummaries();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayStudentSummaries();
  }
}

// ===== فلتر =====
function filterResults() {
  currentPage = 1;
  displayStudentSummaries();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("classFilter").value = "";
  document.getElementById("groupFilter").value = "";
  document.getElementById("yearFilter").value = "";
  document.getElementById("resultFilter").value = "";
  filterResults();
  document.getElementById("studentResultCard").style.display = "none";
}

// ===== احصایې تازه کول =====
function updateStats() {
  const studentsWithScores = students.filter((student) =>
    scores.some((s) => s.studentId === student.id),
  );

  document.getElementById("totalStudents").innerHTML =
    studentsWithScores.length;

  let passed = 0,
    failed = 0,
    conditional = 0;
  let totalScoreSum = 0;
  let totalSubjects = 0;

  studentsWithScores.forEach((student) => {
    const studentScores = scores.filter((s) => s.studentId === student.id);
    const failedCount = studentScores.filter((s) => s.totalScore < 40).length;

    if (failedCount === 0) passed++;
    else if (failedCount <= 3) conditional++;
    else failed++;

    totalScoreSum += studentScores.reduce((sum, s) => sum + s.totalScore, 0);
    totalSubjects += studentScores.length;
  });

  document.getElementById("passedStudents").innerHTML = passed;
  document.getElementById("failedStudents").innerHTML = failed;
  document.getElementById("conditionalStudents").innerHTML = conditional;

  const avgScore =
    totalSubjects > 0 ? Math.round(totalScoreSum / totalSubjects) : 0;
  document.getElementById("averageScore").innerHTML = avgScore;
}

// ===== مودال فعالیتونه =====
function openAddResultModal() {
  currentEditId = null;
  const modal = document.getElementById("resultModal");
  if (modal) {
    modal.classList.add("active");
    document.getElementById("resultForm").reset();
    document.getElementById("totalScore").value = "۰";
    document.getElementById("className").value = "";
    document.getElementById("studentGroup").value = "";
    document.getElementById("studentId").value = "";
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
  currentEditId = null;
}

// ===== د نمرې ثبتول (صنف او ګروپ اوس د انپوټ څخه لوستل کیږي) =====
function saveResult(event) {
  event.preventDefault();

  const studentNameInput = document.getElementById("studentName").value.trim();
  const className = document.getElementById("className").value.trim();
  const studentGroup = document.getElementById("studentGroup").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const year = document.getElementById("year").value;
  const score40 = parseInt(document.getElementById("score40").value) || 0;
  const score60 = parseInt(document.getElementById("score60").value) || 0;
  const notes = document.getElementById("notes").value;
  const studentId = parseInt(document.getElementById("studentId").value);

  if (!studentNameInput || !subject) {
    showMessage("error", "مهرباني وکړئ شاګرد او مضمون انتخاب کړئ");
    return;
  }

  if (score40 > 40 || score60 > 60) {
    showMessage("error", "نمرې باید له حد څخه زیاتې نه وي");
    return;
  }

  const totalScore = score40 + score60;

  // که شاګرد ID موجود نه وي، نو نوی شاګرد جوړوو
  let finalStudentId = studentId;
  if (!finalStudentId) {
    // د نوي شاګرد id جوړول
    finalStudentId = students.length + 1;

    // د شاګرد نوم تجزیه کول (لومړی نوم او پلار نوم)
    const nameParts = studentNameInput.split(" ");
    const firstName = nameParts[0] || studentNameInput;
    const fatherName = nameParts[1] || "";

    // نوی شاګرد په لیست کې اضافه کول
    const newStudent = {
      id: finalStudentId,
      firstName: firstName,
      fatherName: fatherName,
      class: className || "۷",
      group: studentGroup || "A",
      studentId: "جدید" + finalStudentId,
    };
    students.push(newStudent);

    // د شاګردانو لیست تازه کول
    populateStudentsDatalist();
  }

  const newScore = {
    id: scores.length + 1,
    studentId: finalStudentId,
    subject: subject,
    score40: score40,
    score60: score60,
    totalScore: totalScore,
  };

  scores.push(newScore);
  closeModal("resultModal");
  displayStudentSummaries();
  updateStats();

  const searchInput = document.getElementById("searchInput").value.trim();
  if (searchInput) {
    const student = students.find(
      (s) =>
        s.firstName.includes(searchInput) ||
        s.fatherName.includes(searchInput) ||
        s.studentId.includes(searchInput),
    );
    if (student && student.id === finalStudentId) {
      displayStudentResults(finalStudentId);
    }
  }

  showMessage("success", "نمرې په بریالیتوب سره ثبت شوې!");
}

// ===== د شاګرد د نتایجو چاپ =====
function printStudentResults(studentId) {
  const student = students.find((s) => s.id === studentId);
  if (!student) return;

  const studentScores = scores.filter((s) => s.studentId === studentId);
  if (studentScores.length === 0) {
    showMessage("info", "د دې شاګرد لپاره نمرې نه دي ثبت شوې");
    return;
  }

  const failedCount = studentScores.filter((s) => s.totalScore < 40).length;
  let overallResult = "";
  let resultClass = "";

  if (failedCount === 0) {
    overallResult = "پاس";
    resultClass = "pass";
  } else if (failedCount <= 3) {
    overallResult = "مشروط";
    resultClass = "conditional";
  } else {
    overallResult = "ناکام";
    resultClass = "fail";
  }

  const totalScoreSum = studentScores.reduce((sum, s) => sum + s.totalScore, 0);
  const averageScore = Math.round(totalScoreSum / studentScores.length);

  let subjectsHtml = "";
  studentScores.forEach((score) => {
    subjectsHtml += `
            <tr>
                <td>${score.subject}</td>
                <td>${score.score40}</td>
                <td>${score.score60}</td>
                <td>${score.totalScore}</td>
                <td>${score.totalScore >= 40 ? "پاس" : "ناکام"}</td>
            </tr>
        `;
  });

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د ${student.firstName} ${student.fatherName} نتایج</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 40px; }
            .header { text-align: center; margin-bottom: 30px; }
            .student-info { margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #f55; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
            .summary { margin-top: 20px; display: flex; justify-content: space-around; flex-wrap: wrap; }
            .pass { color: #00b09b; }
            .fail { color: #f55; }
            .conditional { color: #f39c12; }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>د شاګرد نتایج</h1>
        </div>
        
        <div class="student-info">
            <h2>${student.firstName} ${student.fatherName}</h2>
            <p>اساس نمبر: ${student.studentId} | صنف: ${student.class} - ګروپ ${student.group}</p>
            <p>ټوله پایله: <strong class="${resultClass}">${overallResult}</strong></p>
        </div>
        
        <table>
            <thead>
                <tr>
                    <th>مضمون</th>
                    <th>څلورنیم (۴۰)</th>
                    <th>فاینل (۶۰)</th>
                    <th>ټوله نمره</th>
                    <th>پایله</th>
                </tr>
            </thead>
            <tbody>
                ${subjectsHtml}
            </tbody>
        </table>
        
        <div class="summary">
            <div><strong>ټول مضامین:</strong> ${studentScores.length}</div>
            <div><strong>ناکام مضامین:</strong> ${failedCount}</div>
            <div><strong>ټولټال نمرې:</strong> ${totalScoreSum}</div>
            <div><strong>منځنۍ نمره:</strong> ${averageScore}</div>
        </div>
    </body>
    </html>
    `);
  printWindow.document.close();
  printWindow.print();
}

function printSummaryReport() {
  printReport();
}

function printReport() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د نتایجو راپور</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #f55; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
        </style>
    </head>
    <body>
        <h1 style="text-align: center;">د نتایجو راپور</h1>
        <table>
            <thead>
                <tr>
                    <th>نوم</th>
                    <th>پلار نوم</th>
                    <th>اساس نمبر</th>
                    <th>صنف</th>
                    <th>ګروپ</th>
                    <th>مضامین</th>
                    <th>ټولټال</th>
                    <th>منځنۍ</th>
                    <th>پایله</th>
                </tr>
            </thead>
            <tbody>
                ${students
                  .map((s) => {
                    const studentScores = scores.filter(
                      (score) => score.studentId === s.id,
                    );
                    if (studentScores.length === 0) return "";

                    const subjectCount = studentScores.length;
                    const totalScore = studentScores.reduce(
                      (sum, sc) => sum + sc.totalScore,
                      0,
                    );
                    const avgScore = Math.round(totalScore / subjectCount);
                    const failedCount = studentScores.filter(
                      (sc) => sc.totalScore < 40,
                    ).length;

                    let result = "";
                    if (failedCount === 0) result = "پاس";
                    else if (failedCount <= 3) result = "مشروط";
                    else result = "ناکام";

                    return `
                    <tr>
                        <td>${s.firstName}</td>
                        <td>${s.fatherName}</td>
                        <td>${s.studentId}</td>
                        <td>${s.class}</td>
                        <td>${s.group}</td>
                        <td>${subjectCount}</td>
                        <td>${totalScore}</td>
                        <td>${avgScore}</td>
                        <td>${result}</td>
                    </tr>
                    `;
                  })
                  .join("")}
            </tbody>
        </table>
    </body>
    </html>
    `);
  printWindow.document.close();
  printWindow.print();
}

// ===== د پیغام ښودل =====
function showMessage(type, text) {
  const messageDiv = document.createElement("div");
  messageDiv.className =
    type === "success" ? "success-message" : "error-message";
  messageDiv.innerHTML = `<i class="fas ${type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}"></i> ${text}`;

  const mainContent = document.querySelector(".main-content");
  if (mainContent) {
    mainContent.insertBefore(messageDiv, mainContent.firstChild);
  }

  setTimeout(() => messageDiv.remove(), 3000);
}
