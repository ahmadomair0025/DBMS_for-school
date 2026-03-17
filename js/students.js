// ===== د شاګردانو معلومات =====
let students = [
  {
    id: 1,
    firstName: "علی",
    fatherName: "محمد",
    grandFatherName: "احمد",
    studentId: "۲۴۵۶",
    enrollYear: "۱۴۰۲",
    nationality: "افغان",
    tazkiraNo: "۱۲۳۴۵۶",
    motherTongue: "پښتو",
    age: 16,
    fatherJob: "مزدور",
    class: "۱۰",
    classGroup: "A",
    province: "کابل",
    district: "پغمان",
    village: "مرکزی",
    currentProvince: "کابل",
    currentDistrict: "چهارآسیاب",
    currentVillage: "ناحیه ۶",
    photo:
      "https://ui-avatars.com/api/?name=علی+احمد&background=667eea&color=fff&size=100",
  },
  {
    id: 2,
    firstName: "فاطمه",
    fatherName: "کریم",
    grandFatherName: "حسین",
    studentId: "۲۴۸۹",
    enrollYear: "۱۴۰۲",
    nationality: "افغان",
    tazkiraNo: "۷۸۹۰۱۲",
    motherTongue: "پښتو",
    age: 15,
    fatherJob: "تاجر",
    class: "۹",
    classGroup: "B",
    province: "کابل",
    district: "استالف",
    village: "مرکزی",
    currentProvince: "کابل",
    currentDistrict: "کارته نو",
    currentVillage: "ناحیه ۳",
    photo:
      "https://ui-avatars.com/api/?name=فاطمه+کریم&background=f093fb&color=fff&size=100",
  },
  {
    id: 3,
    firstName: "احمد",
    fatherName: "حسن",
    grandFatherName: "علی",
    studentId: "۲۵۰۱",
    enrollYear: "۱۴۰۱",
    nationality: "افغان",
    tazkiraNo: "۳۴۵۶۷۸",
    motherTongue: "دری",
    age: 17,
    fatherJob: "ډاکټر",
    class: "۱۱",
    classGroup: "A",
    province: "هرات",
    district: "انجیل",
    village: "مرکزی",
    currentProvince: "هرات",
    currentDistrict: "ناحیه ۲",
    currentVillage: "مرکزی",
    photo:
      "https://ui-avatars.com/api/?name=احمد+حسن&background=00b09b&color=fff&size=100",
  },
  {
    id: 4,
    firstName: "زهرا",
    fatherName: "رحمان",
    grandFatherName: "قاسم",
    studentId: "۲۵۱۵",
    enrollYear: "۱۴۰۳",
    nationality: "افغان",
    tazkiraNo: "۹۰۱۲۳۴",
    motherTongue: "پښتو",
    age: 14,
    fatherJob: "انجنیر",
    class: "۸",
    classGroup: "C",
    province: "ننګرهار",
    district: "بهسود",
    village: "مرکزی",
    currentProvince: "ننګرهار",
    currentDistrict: "ناحیه ۱",
    currentVillage: "مرکزی",
    photo:
      "https://ui-avatars.com/api/?name=زهرا+رحمان&background=f55&color=fff&size=100",
  },
  {
    id: 5,
    firstName: "محمد",
    fatherName: "عمر",
    grandFatherName: "خان",
    studentId: "۲۵۲۰",
    enrollYear: "۱۴۰۳",
    nationality: "افغان",
    tazkiraNo: "۵۶۷۸۹۰",
    motherTongue: "پښتو",
    age: 13,
    fatherJob: "معلم",
    class: "۷",
    classGroup: "A",
    province: "کابل",
    district: "پغمان",
    village: "مرکزی",
    currentProvince: "کابل",
    currentDistrict: "پغمان",
    currentVillage: "مرکزی",
    photo:
      "https://ui-avatars.com/api/?name=محمد+عمر&background=6c5ce7&color=fff&size=100",
  },
];

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 10;
let filteredStudents = [...students];
let currentEditId = null; // د Edit لپاره

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  displayStudents();
  updateStats();

  // د فلتر بیا تنظیم تڼۍ
  const resetBtn = document.querySelector(".btn-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetFilters);
  }

  // د کال انپوټ لپاسه Event Listener
  const yearInput = document.getElementById("enrollYear");
  if (yearInput) {
    yearInput.addEventListener("input", function (e) {
      let value = e.target.value.replace(/[^۰-۹0-9]/g, "");
      e.target.value = value;
    });
  }
});

// ===== د شاګردانو ښودل =====
function displayStudents() {
  const tbody = document.getElementById("studentsTableBody");
  if (!tbody) return;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedStudents = filteredStudents.slice(start, end);

  tbody.innerHTML = "";

  if (paginatedStudents.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="9" class="empty-table"><i class="fas fa-users-slash"></i><br>هیڅ شاګرد ونه موندل شو</td></tr>';
    return;
  }

  paginatedStudents.forEach((student) => {
    // د تصویر تایید - که photo موجود نه وي، نوی جوړ کړئ
    const photoUrl =
      student.photo && student.photo !== ""
        ? student.photo
        : `https://ui-avatars.com/api/?name=${student.firstName}+${student.fatherName}&background=667eea&color=fff&size=100`;

    const row = document.createElement("tr");
    row.innerHTML = `
            <td>
                <div class="student-name-cell">
                    <img src="${photoUrl}" 
                         class="student-thumb" 
                         alt="${student.firstName}"
                         onerror="this.src='https://ui-avatars.com/api/?name=${student.firstName}+${student.fatherName}&background=667eea&color=fff&size=100'">
                    ${student.firstName}
                </div>
            </td>
            <td>${student.fatherName}</td>
            <td>${student.grandFatherName || "-"}</td>
            <td>${student.studentId}</td>
            <td><span class="class-badge">${student.class}</span></td>
            <td>${student.enrollYear}</td>
            <td>${student.nationality}</td>
            <td>${student.age}</td>
            <td>
                <button class="action-btn view-btn" onclick="viewStudentDetails(${student.id})" title="کتل">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn edit-btn" onclick="editStudent(${student.id})" title="سمول">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})" title="لرې کول">
                    <i class="fas fa-trash"></i>
                </button>
                <button class="action-btn print-btn" onclick="printStudent(${student.id})" title="چاپ">
                    <i class="fas fa-print"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });

  updatePagination();
}

// ===== د Edit مودال پرانیستل =====
function editStudent(id) {
  const student = students.find((s) => s.id === id);
  if (!student) return;

  currentEditId = id;

  // فورم ډکول
  document.getElementById("firstName").value = student.firstName;
  document.getElementById("fatherName").value = student.fatherName;
  document.getElementById("grandFatherName").value =
    student.grandFatherName || "";
  document.getElementById("studentId").value = student.studentId;
  document.getElementById("enrollYear").value = student.enrollYear;
  document.getElementById("nationality").value = student.nationality;
  document.getElementById("tazkiraNo").value = student.tazkiraNo || "";
  document.getElementById("motherTongue").value = student.motherTongue;
  document.getElementById("age").value = student.age;
  document.getElementById("fatherJob").value = student.fatherJob || "";
  document.getElementById("class").value = student.class;
  document.getElementById("classGroup").value = student.classGroup || "";
  document.getElementById("province").value = student.province || "";
  document.getElementById("district").value = student.district || "";
  document.getElementById("village").value = student.village || "";
  document.getElementById("currentProvince").value =
    student.currentProvince || "";
  document.getElementById("currentDistrict").value =
    student.currentDistrict || "";
  document.getElementById("currentVillage").value =
    student.currentVillage || "";

  // د موډل سرلیک بدلول
  document.getElementById("studentModal").classList.add("active");
  document.querySelector("#studentModal .modal-header h2").innerHTML =
    '<i class="fas fa-edit"></i> سمول شاګرد';
  document.querySelector("#studentModal .btn-save").innerHTML = "تازه کول";
}

// ===== د نوي شاګرد مودال پرانیستل =====
function openAddStudentModal() {
  currentEditId = null;
  document.getElementById("studentForm").reset();
  document.getElementById("studentModal").classList.add("active");
  document.querySelector("#studentModal .modal-header h2").innerHTML =
    '<i class="fas fa-user-plus"></i> ثبت نوی شاګرد';
  document.querySelector("#studentModal .btn-save").innerHTML = "ثبت شاګرد";
}

// ===== د شاګرد ثبتول یا تازه کول =====
function saveStudent(event) {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value;
  const fatherName = document.getElementById("fatherName").value;
  const studentId = document.getElementById("studentId").value;
  const studentClass = document.getElementById("class").value;

  if (!firstName || !fatherName || !studentId || !studentClass) {
    showMessage("error", "مهرباني وکړئ ټول اړین معلومات ډک کړئ");
    return;
  }

  // د عکس فایل
  const photoFile = document.getElementById("photo").files[0];
  let photoUrl;

  if (photoFile) {
    // که نوی عکس انتخاب شوی وي
    photoUrl = URL.createObjectURL(photoFile);
  } else if (currentEditId) {
    // که Edit موډ وي او عکس نه وي بدل شوی، پخوانی عکس وساتئ
    const existingStudent = students.find((s) => s.id === currentEditId);
    photoUrl = existingStudent
      ? existingStudent.photo
      : `https://ui-avatars.com/api/?name=${firstName}+${fatherName}&background=667eea&color=fff&size=100`;
  } else {
    // نوی شاګرد، د Avatar لینک جوړ کړئ
    photoUrl = `https://ui-avatars.com/api/?name=${firstName}+${fatherName}&background=667eea&color=fff&size=100`;
  }

  const studentData = {
    firstName: firstName,
    fatherName: fatherName,
    grandFatherName: document.getElementById("grandFatherName").value,
    studentId: studentId,
    enrollYear: document.getElementById("enrollYear").value || "۱۴۰۳",
    nationality: document.getElementById("nationality").value || "افغان",
    tazkiraNo: document.getElementById("tazkiraNo").value,
    motherTongue: document.getElementById("motherTongue").value || "پښتو",
    age: parseInt(document.getElementById("age").value) || 0,
    fatherJob: document.getElementById("fatherJob").value,
    class: studentClass,
    classGroup: document.getElementById("classGroup").value,
    province: document.getElementById("province").value,
    district: document.getElementById("district").value,
    village: document.getElementById("village").value,
    currentProvince: document.getElementById("currentProvince").value,
    currentDistrict: document.getElementById("currentDistrict").value,
    currentVillage: document.getElementById("currentVillage").value,
    photo: photoUrl,
  };

  if (currentEditId) {
    // تازه کول (Edit)
    const index = students.findIndex((s) => s.id === currentEditId);
    if (index !== -1) {
      students[index] = { ...students[index], ...studentData };
      showMessage("success", "د شاګرد معلومات تازه شول!");
    }
  } else {
    // نوی ثبت
    const newStudent = {
      id: students.length + 1,
      ...studentData,
    };
    students.push(newStudent);
    showMessage("success", "شاګرد په بریالیتوب سره ثبت شو!");
  }

  filteredStudents = [...students];
  closeModal();
  displayStudents();
  updateStats();
}

// ===== مودال بندول =====
function closeModal() {
  document.getElementById("studentModal").classList.remove("active");
  document.getElementById("teacherModal")?.classList.remove("active");
  const detailsModal = document.getElementById("teacherDetailsModal");
  if (detailsModal) {
    detailsModal.style.display = "none";
  }
  currentEditId = null;
}

// ===== د مخونو شمېر تازه کول =====
function updatePagination() {
  const total = filteredStudents.length;
  const start = total === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const end = Math.min(start + rowsPerPage - 1, total);

  const pageInfo = document.getElementById("pageInfo");
  if (pageInfo) {
    pageInfo.innerHTML =
      total === 0 ? "۰ - ۰ له ۰" : `${start} - ${end} له ${total}`;
  }

  const prevBtn = document.querySelector(".page-btn:first-child");
  const nextBtn = document.querySelector(".page-btn:last-child");

  if (prevBtn) {
    prevBtn.disabled = currentPage === 1;
  }
  if (nextBtn) {
    nextBtn.disabled = currentPage >= Math.ceil(total / rowsPerPage);
  }
}

// ===== لټون =====
function searchStudents() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();

  if (searchTerm === "") {
    filteredStudents = [...students];
  } else {
    filteredStudents = students.filter((student) => {
      return (
        student.firstName.includes(searchTerm) ||
        student.fatherName.includes(searchTerm) ||
        student.studentId.includes(searchTerm)
      );
    });
  }

  currentPage = 1;
  displayStudents();
  updateStats();
}

// ===== فلتر د صنف له مخې =====
function filterByClass(className) {
  const classFilter = document.getElementById("classFilter");
  if (classFilter) {
    classFilter.value = className;
  }
  filterStudents();
}

// ===== فلتر =====
function filterStudents() {
  const classFilter = document.getElementById("classFilter").value;
  const yearFilter = document.getElementById("yearFilter").value;

  filteredStudents = students.filter((student) => {
    let match = true;
    if (classFilter && student.class !== classFilter) match = false;
    if (yearFilter && student.enrollYear !== yearFilter) match = false;
    return match;
  });

  currentPage = 1;
  displayStudents();
  updateStats();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("classFilter").value = "";
  document.getElementById("yearFilter").value = "";

  filteredStudents = [...students];
  currentPage = 1;
  displayStudents();
  updateStats();
}

// ===== احصایې تازه کول =====
function updateStats() {
  document.getElementById("totalStudents").innerHTML = students.length;

  const primaryStudents = students.filter((s) => {
    const classNum = parseInt(s.class);
    return classNum >= 1 && classNum <= 6;
  }).length;
  document.getElementById("primaryStudents").innerHTML = primaryStudents;

  const middleStudents = students.filter((s) => {
    const classNum = parseInt(s.class);
    return classNum >= 7 && classNum <= 9;
  }).length;
  document.getElementById("middleStudents").innerHTML = middleStudents;

  const highStudents = students.filter((s) => {
    const classNum = parseInt(s.class);
    return classNum >= 10 && classNum <= 12;
  }).length;
  document.getElementById("highStudents").innerHTML = highStudents;

  document.getElementById("todayAdded").innerHTML = "۳";
}

// ===== مخونو حرکت =====
function nextPage() {
  const totalPages = Math.ceil(filteredStudents.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayStudents();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayStudents();
  }
}

// ===== د شاګرد بشپړ معلومات کتل =====
function viewStudentDetails(id) {
  const student = students.find((s) => s.id === id);
  if (!student) return;

  const existingModal = document.getElementById("detailsModal");
  if (existingModal) {
    existingModal.remove();
  }

  // د تصویر تایید
  const photoUrl =
    student.photo && student.photo !== ""
      ? student.photo
      : `https://ui-avatars.com/api/?name=${student.firstName}+${student.fatherName}&background=667eea&color=fff&size=100`;

  const detailsHtml = `
        <div class="details-modal" id="detailsModal">
            <div class="student-details-modal">
                <div class="student-details-header">
                    <h2><i class="fas fa-user-graduate"></i> د شاګرد بشپړ معلومات</h2>
                    <button class="close-details-btn" onclick="closeDetailsModal()">&times;</button>
                </div>
                <div class="student-details-body">
                    <div class="student-photo-section">
                        <img src="${photoUrl}" 
                             class="student-detail-photo" 
                             alt="${student.firstName}"
                             onerror="this.src='https://ui-avatars.com/api/?name=${student.firstName}+${student.fatherName}&background=667eea&color=fff&size=100'">
                        <h3>${student.firstName} ${student.fatherName}</h3>
                        <span class="class-badge large">صنف ${student.class} - ${student.classGroup || "A"}</span>
                    </div>
                    
                    <div class="student-info-grid">
                        <div class="info-card">
                            <h4><i class="fas fa-id-card"></i> شخصي معلومات</h4>
                            <div class="info-row"><span class="info-label">نوم:</span> ${student.firstName}</div>
                            <div class="info-row"><span class="info-label">پلار نوم:</span> ${student.fatherName}</div>
                            <div class="info-row"><span class="info-label">نیکه نوم:</span> ${student.grandFatherName || "-"}</div>
                            <div class="info-row"><span class="info-label">اساس نمبر:</span> ${student.studentId}</div>
                            <div class="info-row"><span class="info-label">تذکیره نمبر:</span> ${student.tazkiraNo || "-"}</div>
                            <div class="info-row"><span class="info-label">ملیت:</span> ${student.nationality}</div>
                            <div class="info-row"><span class="info-label">مورنی ژبه:</span> ${student.motherTongue}</div>
                            <div class="info-row"><span class="info-label">عمر:</span> ${student.age} کاله</div>
                        </div>
                        
                        <div class="info-card">
                            <h4><i class="fas fa-school"></i> تعلیمي معلومات</h4>
                            <div class="info-row"><span class="info-label">صنف:</span> ${student.class}</div>
                            <div class="info-row"><span class="info-label">صنف ګروف:</span> ${student.classGroup || "A"}</div>
                            <div class="info-row"><span class="info-label">شمولیت کال:</span> ${student.enrollYear}</div>
                            <div class="info-row"><span class="info-label">پلار دنده:</span> ${student.fatherJob || "-"}</div>
                        </div>
                        
                        <div class="info-card">
                            <h4><i class="fas fa-map-marker-alt"></i> اصلي پته</h4>
                            <div class="info-row"><span class="info-label">ولایت:</span> ${student.province || "-"}</div>
                            <div class="info-row"><span class="info-label">ولسوالی:</span> ${student.district || "-"}</div>
                            <div class="info-row"><span class="info-label">کلی:</span> ${student.village || "-"}</div>
                        </div>
                        
                        <div class="info-card">
                            <h4><i class="fas fa-map-pin"></i> فعلی پته</h4>
                            <div class="info-row"><span class="info-label">ولایت:</span> ${student.currentProvince || "-"}</div>
                            <div class="info-row"><span class="info-label">ولسوالی:</span> ${student.currentDistrict || "-"}</div>
                            <div class="info-row"><span class="info-label">کلی:</span> ${student.currentVillage || "-"}</div>
                        </div>
                    </div>
                </div>
                <div class="student-details-footer">
                    <button class="btn-print" onclick="printStudentDetails(${student.id})">
                        <i class="fas fa-print"></i> چاپ
                    </button>
                    <button class="btn-close" onclick="closeDetailsModal()">
                        <i class="fas fa-times"></i> بندول
                    </button>
                </div>
            </div>
        </div>
    `;

  document.body.insertAdjacentHTML("beforeend", detailsHtml);
}

function closeDetailsModal() {
  const modal = document.getElementById("detailsModal");
  if (modal) {
    modal.remove();
  }
}

// ===== د شاګرد معلومات چاپ =====
function printStudentDetails(id) {
  const student = students.find((s) => s.id === id);
  if (!student) return;

  const photoUrl =
    student.photo && student.photo !== ""
      ? student.photo
      : `https://ui-avatars.com/api/?name=${student.firstName}+${student.fatherName}&background=667eea&color=fff&size=100`;

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
        <html dir="rtl">
        <head>
            <title>د شاګرد بشپړ معلومات - ${student.firstName}</title>
            <style>
                body { font-family: 'Segoe UI', sans-serif; padding: 40px; }
                .header { text-align: center; margin-bottom: 40px; }
                .photo { width: 120px; height: 120px; border-radius: 60px; margin-bottom: 20px; }
                .section { margin-bottom: 30px; }
                .section-title { color: #667eea; border-bottom: 2px solid #667eea; padding-bottom: 5px; margin-bottom: 15px; }
                .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; }
                .info-row { margin-bottom: 8px; }
                .label { font-weight: bold; color: #555; }
                .class-badge { background: #667eea; color: white; padding: 3px 10px; border-radius: 20px; }
            </style>
        </head>
        <body>
            <div class="header">
                <img src="${photoUrl}" class="photo" alt="${student.firstName}" onerror="this.src='https://ui-avatars.com/api/?name=${student.firstName}+${student.fatherName}&background=667eea&color=fff&size=100'">
                <h1>${student.firstName} ${student.fatherName}</h1>
                <span class="class-badge">صنف ${student.class} - ${student.classGroup || "A"}</span>
            </div>
            
            <div class="section">
                <h2 class="section-title">شخصي معلومات</h2>
                <div class="info-grid">
                    <div class="info-row"><span class="label">نوم:</span> ${student.firstName}</div>
                    <div class="info-row"><span class="label">پلار نوم:</span> ${student.fatherName}</div>
                    <div class="info-row"><span class="label">نیکه نوم:</span> ${student.grandFatherName || "-"}</div>
                    <div class="info-row"><span class="label">اساس نمبر:</span> ${student.studentId}</div>
                    <div class="info-row"><span class="label">تذکیره نمبر:</span> ${student.tazkiraNo || "-"}</div>
                    <div class="info-row"><span class="label">ملیت:</span> ${student.nationality}</div>
                    <div class="info-row"><span class="label">مورنی ژبه:</span> ${student.motherTongue}</div>
                    <div class="info-row"><span class="label">عمر:</span> ${student.age} کاله</div>
                </div>
            </div>
            
            <div class="section">
                <h2 class="section-title">تعلیمي معلومات</h2>
                <div class="info-grid">
                    <div class="info-row"><span class="label">صنف:</span> ${student.class}</div>
                    <div class="info-row"><span class="label">صنف ګروف:</span> ${student.classGroup || "A"}</div>
                    <div class="info-row"><span class="label">شمولیت کال:</span> ${student.enrollYear}</div>
                    <div class="info-row"><span class="label">پلار دنده:</span> ${student.fatherJob || "-"}</div>
                </div>
            </div>
            
            <div class="section">
                <h2 class="section-title">اصلي پته</h2>
                <div class="info-grid">
                    <div class="info-row"><span class="label">ولایت:</span> ${student.province || "-"}</div>
                    <div class="info-row"><span class="label">ولسوالی:</span> ${student.district || "-"}</div>
                    <div class="info-row"><span class="label">کلی:</span> ${student.village || "-"}</div>
                </div>
            </div>
            
            <div class="section">
                <h2 class="section-title">فعلی پته</h2>
                <div class="info-grid">
                    <div class="info-row"><span class="label">ولایت:</span> ${student.currentProvince || "-"}</div>
                    <div class="info-row"><span class="label">ولسوالی:</span> ${student.currentDistrict || "-"}</div>
                    <div class="info-row"><span class="label">کلی:</span> ${student.currentVillage || "-"}</div>
                </div>
            </div>
        </body>
        </html>
    `);
  printWindow.document.close();
  printWindow.print();
}

// ===== د شاګرد لرې کول =====
function deleteStudent(id) {
  if (confirm("آیا تاسو ډاډه یاست چې غواړئ دا شاګرد لرې کړئ؟")) {
    students = students.filter((s) => s.id !== id);
    filteredStudents = [...students];

    const totalPages = Math.ceil(filteredStudents.length / rowsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage = totalPages;
    }

    displayStudents();
    updateStats();
    showMessage("success", "شاګرد په بریالیتوب سره لرې شو!");
  }
}

// ===== د شاګرد چاپ =====
function printStudent(id) {
  printStudentDetails(id);
}

// ===== راپور چاپ =====
function printReport() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
        <html dir="rtl">
        <head>
            <title>د ټولو شاګردانو راپور</title>
            <style>
                body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th { background: #667eea; color: white; padding: 10px; }
                td { padding: 8px; border-bottom: 1px solid #ddd; }
                .class-badge { background: #667eea; color: white; padding: 2px 8px; border-radius: 20px; }
            </style>
        </head>
        <body>
            <h1 style="text-align: center;">د ټولو شاګردانو راپور</h1>
            <table>
                <thead>
                    <tr>
                        <th>نوم</th>
                        <th>پلار نوم</th>
                        <th>اساس نمبر</th>
                        <th>صنف</th>
                        <th>کال</th>
                    </tr>
                </thead>
                <tbody>
                    ${students
                      .map(
                        (s) => `
                        <tr>
                            <td>${s.firstName}</td>
                            <td>${s.fatherName}</td>
                            <td>${s.studentId}</td>
                            <td><span class="class-badge">${s.class}</span></td>
                            <td>${s.enrollYear}</td>
                        </tr>
                    `,
                      )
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
  mainContent.insertBefore(messageDiv, mainContent.firstChild);

  setTimeout(() => {
    messageDiv.remove();
  }, 3000);
}

// ===== د مودال بندول د کلیک سره =====
window.onclick = function (event) {
  const modal = document.getElementById("studentModal");
  if (event.target === modal) {
    closeModal();
  }
};

// ===== د کیبورډ د Escape تڼۍ سره بندول =====
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
    closeDetailsModal();
  }
});
