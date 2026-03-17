// ===== د صنفونو معلومات =====
let classes = [
  {
    id: 1,
    grade: "۱۰",
    section: "A",
    className: "۱۰ - A",
    teacher: "احمد کریم",
    studentCount: 32,
    capacity: 35,
    subjectCount: 8,
    shift: "سهار",
    status: "فعال",
    subjects: [
      "ریاضی",
      "فزیک",
      "کیمیا",
      "بیولوژی",
      "پښتو",
      "دری",
      "انګلیسي",
      "اسلامیات",
    ],
    notes: "غوره صنف",
  },
  {
    id: 2,
    grade: "۹",
    section: "B",
    className: "۹ - B",
    teacher: "محمد حسن",
    studentCount: 28,
    capacity: 35,
    subjectCount: 7,
    shift: "سهار",
    status: "فعال",
    subjects: ["ریاضی", "فزیک", "کیمیا", "بیولوژی", "پښتو", "دری", "انګلیسي"],
    notes: "",
  },
  {
    id: 3,
    grade: "۸",
    section: "C",
    className: "۸ - C",
    teacher: "زهرا رحمانی",
    studentCount: 30,
    capacity: 30,
    subjectCount: 7,
    shift: "ماښام",
    status: "فعال",
    subjects: ["ریاضی", "فزیک", "بیولوژی", "پښتو", "دری", "انګلیسي", "تاریخ"],
    notes: "ډک صنف",
  },
  {
    id: 4,
    grade: "۷",
    section: "A",
    className: "۷ - A",
    teacher: "فاطمه کریمی",
    studentCount: 25,
    capacity: 35,
    subjectCount: 6,
    shift: "سهار",
    status: "فعال",
    subjects: ["ریاضی", "پښتو", "دری", "انګلیسي", "تاریخ", "جغرافیه"],
    notes: "",
  },
  {
    id: 5,
    grade: "۱۱",
    section: "B",
    className: "۱۱ - B",
    teacher: "احمد کریم",
    studentCount: 20,
    capacity: 30,
    subjectCount: 8,
    shift: "ماښام",
    status: "غیر فعال",
    subjects: [
      "ریاضی",
      "فزیک",
      "کیمیا",
      "بیولوژی",
      "پښتو",
      "دری",
      "انګلیسي",
      "اسلامیات",
    ],
    notes: "تعداد کم",
  },
];

// ===== د شاګردانو او استادانو شمېر (د بیلګې په توګه) =====
let totalStudents = 456;
let totalTeachers = 24;
let totalSubjects = 24;

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 6; // په هر مخ کې ۶ کارډونه
let filteredClasses = [...classes];
let currentEditId = null;

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  displayClasses();
  updateStats();

  // د فلتر بیا تنظیم تڼۍ
  const resetBtn = document.querySelector(".btn-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetFilters);
  }

  // د ټولګي او برخې د اتوماتیک نوم جوړولو لپاره
  const gradeSelect = document.getElementById("grade");
  const sectionSelect = document.getElementById("section");
  const classNameInput = document.getElementById("className");

  if (gradeSelect && sectionSelect && classNameInput) {
    function updateClassName() {
      const grade = gradeSelect.value;
      const section = sectionSelect.value;
      if (grade && section) {
        classNameInput.value = `${grade} - ${section}`;
      } else {
        classNameInput.value = "";
      }
    }

    gradeSelect.addEventListener("change", updateClassName);
    sectionSelect.addEventListener("change", updateClassName);
  }
});

// ===== د صنفونو ښودل =====
function displayClasses() {
  const grid = document.getElementById("classesGrid");
  if (!grid) return;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedClasses = filteredClasses.slice(start, end);

  grid.innerHTML = "";

  if (paginatedClasses.length === 0) {
    grid.innerHTML =
      '<div class="empty-grid"><i class="fas fa-users-slash"></i><br>هیڅ صنف ونه موندل شو</div>';
    return;
  }

  paginatedClasses.forEach((cls) => {
    const capacityPercentage = (cls.studentCount / cls.capacity) * 100;
    const statusClass =
      cls.status === "فعال" ? "status-active" : "status-inactive";

    // د مضامینو ټګونه
    const subjectTags = cls.subjects
      .slice(0, 4)
      .map((subject) => `<span class="subject-tag">${subject}</span>`)
      .join("");

    const moreSubjects =
      cls.subjects.length > 4
        ? `<span class="subject-tag">+${cls.subjects.length - 4}</span>`
        : "";

    const card = document.createElement("div");
    card.className = "class-card";
    card.innerHTML = `
            <div class="class-header">
                <span class="class-name">${cls.grade}</span>
                <span class="class-section">برخه ${cls.section}</span>
            </div>
            <div class="class-body">
                <div class="class-teacher">
                    <i class="fas fa-chalkboard-teacher"></i>
                    <span class="teacher-name">${cls.teacher}</span>
                </div>
                
                <div class="class-stats-mini">
                    <div class="stat-mini">
                        <span class="value">${cls.studentCount}</span>
                        <span class="label">شاګردان</span>
                    </div>
                    <div class="stat-mini">
                        <span class="value">${cls.subjectCount}</span>
                        <span class="label">مضامین</span>
                    </div>
                    <div class="stat-mini">
                        <span class="value"><span class="shift-badge">${cls.shift}</span></span>
                        <span class="label">وخت</span>
                    </div>
                </div>
                
                <div class="capacity-bar">
                    <div class="capacity-info">
                        <span>ګنجایش</span>
                        <span>${cls.studentCount} / ${cls.capacity}</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${capacityPercentage}%"></div>
                    </div>
                </div>
                
                <div class="subjects-list">
                    <h4>مضامین</h4>
                    <div class="subject-tags">
                        ${subjectTags}
                        ${moreSubjects}
                    </div>
                </div>
                
                <div style="display: flex; gap: 10px; margin-top: 10px;">
                    <span class="status-badge ${statusClass}">${cls.status}</span>
                </div>
            </div>
            <div class="class-footer">
                <button class="class-action-btn view-class-btn" onclick="viewClassDetails(${cls.id})">
                    <i class="fas fa-eye"></i> کتل
                </button>
                <button class="class-action-btn edit-class-btn" onclick="editClass(${cls.id})">
                    <i class="fas fa-edit"></i> سمول
                </button>
                <button class="class-action-btn delete-class-btn" onclick="deleteClass(${cls.id})">
                    <i class="fas fa-trash"></i> لرې کول
                </button>
            </div>
        `;
    grid.appendChild(card);
  });

  updatePagination();
}

// ===== د مخونو شمېر تازه کول =====
function updatePagination() {
  const total = filteredClasses.length;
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
function searchClasses() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();

  if (searchTerm === "") {
    filteredClasses = [...classes];
  } else {
    filteredClasses = classes.filter((cls) => {
      return (
        cls.className.includes(searchTerm) ||
        cls.teacher.includes(searchTerm) ||
        cls.grade.includes(searchTerm)
      );
    });
  }

  currentPage = 1;
  displayClasses();
}

// ===== فلتر =====
function filterClasses() {
  const gradeFilter = document.getElementById("gradeFilter").value;
  const sectionFilter = document.getElementById("sectionFilter").value;

  filteredClasses = classes.filter((cls) => {
    let match = true;
    if (gradeFilter && cls.grade !== gradeFilter) match = false;
    if (sectionFilter && cls.section !== sectionFilter) match = false;
    return match;
  });

  currentPage = 1;
  displayClasses();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  const searchInput = document.getElementById("searchInput");
  const gradeFilter = document.getElementById("gradeFilter");
  const sectionFilter = document.getElementById("sectionFilter");

  if (searchInput) searchInput.value = "";
  if (gradeFilter) gradeFilter.value = "";
  if (sectionFilter) sectionFilter.value = "";

  filteredClasses = [...classes];
  currentPage = 1;
  displayClasses();
}

// ===== احصایې تازه کول =====
function updateStats() {
  document.getElementById("totalClasses").innerHTML = classes.length;
  document.getElementById("totalStudents").innerHTML = totalStudents;
  document.getElementById("totalTeachers").innerHTML = totalTeachers;
  document.getElementById("totalSubjects").innerHTML = totalSubjects;

  const activeClasses = classes.filter((c) => c.status === "فعال").length;
  document.getElementById("todayActive").innerHTML = activeClasses;
}

// ===== مخونو حرکت =====
function nextPage() {
  const totalPages = Math.ceil(filteredClasses.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayClasses();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayClasses();
  }
}

// ===== مودال فعالیتونه =====
function openAddClassModal() {
  currentEditId = null;
  const modal = document.getElementById("classModal");
  if (modal) {
    modal.classList.add("active");
    const form = document.getElementById("classForm");
    if (form) form.reset();
    const header = document.querySelector("#classModal .modal-header h2");
    if (header)
      header.innerHTML = '<i class="fas fa-plus-circle"></i> ثبت نوی صنف';
    const saveBtn = document.querySelector("#classModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "ثبت صنف";
  }
}

function closeModal() {
  const modal = document.getElementById("classModal");
  if (modal) modal.classList.remove("active");

  const detailsModal = document.getElementById("classDetailsModal");
  if (detailsModal) {
    detailsModal.style.display = "none";
    detailsModal.remove();
  }

  currentEditId = null;
}

// ===== د صنف ثبتول یا تازه کول =====
function saveClass(event) {
  event.preventDefault();

  const grade = document.getElementById("grade").value;
  const section = document.getElementById("section").value;
  const teacher = document.getElementById("teacher").value;

  if (!grade || !section || !teacher) {
    showMessage("error", "مهرباني وکړئ ټول اړین معلومات ډک کړئ");
    return;
  }

  const className = `${grade} - ${section}`;

  const classData = {
    grade: grade,
    section: section,
    className: className,
    teacher: teacher,
    studentCount: parseInt(document.getElementById("studentCount").value) || 0,
    capacity: parseInt(document.getElementById("capacity").value) || 35,
    subjectCount: parseInt(document.getElementById("subjectCount").value) || 0,
    shift: document.getElementById("shift").value,
    status: document.getElementById("status").value,
    subjects: ["ریاضی", "پښتو", "دری", "انګلیسي"], // پیش فرض مضامین
    notes: document.getElementById("notes").value,
  };

  if (currentEditId) {
    // تازه کول (Edit)
    const index = classes.findIndex((c) => c.id === currentEditId);
    if (index !== -1) {
      classes[index] = { ...classes[index], ...classData };
      showMessage("success", "د صنف معلومات تازه شول!");
    }
  } else {
    // نوی ثبت
    const newClass = {
      id: classes.length + 1,
      ...classData,
    };
    classes.push(newClass);
    showMessage("success", "صنف په بریالیتوب سره ثبت شو!");
  }

  filteredClasses = [...classes];
  closeModal();
  displayClasses();
  updateStats();
}

// ===== د صنف سمول =====
function editClass(id) {
  const cls = classes.find((c) => c.id === id);
  if (!cls) return;

  currentEditId = id;

  // فورم ډکول
  document.getElementById("grade").value = cls.grade;
  document.getElementById("section").value = cls.section;
  document.getElementById("className").value = cls.className;
  document.getElementById("teacher").value = cls.teacher;
  document.getElementById("studentCount").value = cls.studentCount;
  document.getElementById("capacity").value = cls.capacity;
  document.getElementById("subjectCount").value = cls.subjectCount;
  document.getElementById("shift").value = cls.shift;
  document.getElementById("status").value = cls.status;
  document.getElementById("notes").value = cls.notes || "";

  const modal = document.getElementById("classModal");
  if (modal) {
    modal.classList.add("active");
    const header = document.querySelector("#classModal .modal-header h2");
    if (header) header.innerHTML = '<i class="fas fa-edit"></i> سمول صنف';
    const saveBtn = document.querySelector("#classModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "تازه کول";
  }
}

// ===== د صنف بشپړ معلومات کتل =====
function viewClassDetails(id) {
  const cls = classes.find((c) => c.id === id);
  if (!cls) return;

  const capacityPercentage = (cls.studentCount / cls.capacity) * 100;
  const statusClass =
    cls.status === "فعال" ? "status-active" : "status-inactive";

  const subjectTags = cls.subjects
    .map((subject) => `<span class="subject-tag">${subject}</span>`)
    .join("");

  // د پخواني موډل لرې کول که موجود وي
  const existingModal = document.getElementById("classDetailsModal");
  if (existingModal) {
    existingModal.remove();
  }

  const detailsHtml = `
    <div class="details-modal" id="classDetailsModal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 3000; align-items: center; justify-content: center;">
        <div class="student-details-modal" style="background: white; width: 90%; max-width: 800px; border-radius: 20px; max-height: 90vh; overflow-y: auto;">
            <div class="student-details-header" style="background: linear-gradient(135deg, #f093fb, #f5576c); color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center; border-radius: 20px 20px 0 0;">
                <h2><i class="fas fa-users"></i> د صنف بشپړ معلومات</h2>
                <button class="close-details-btn" onclick="closeModal()" style="background: none; border: none; color: white; font-size: 2em; cursor: pointer;">&times;</button>
            </div>
            <div class="student-details-body" style="padding: 25px;">
                <div style="text-align: center; margin-bottom: 30px;">
                    <div style="display: inline-block; background: linear-gradient(135deg, #f093fb, #f5576c); color: white; width: 80px; height: 80px; border-radius: 50%; line-height: 80px; font-size: 2.5em; margin-bottom: 15px;">
                        <i class="fas fa-users"></i>
                    </div>
                    <h3 style="font-size: 2em; color: #333;">${cls.className}</h3>
                    <span class="status-badge ${statusClass}" style="margin: 10px;">${cls.status}</span>
                    <span class="shift-badge">${cls.shift}</span>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
                        <h4 style="color: #f093fb; margin-bottom: 15px;"><i class="fas fa-info-circle"></i> اساسي معلومات</h4>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">ټولګی:</span> ${cls.grade}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">برخه:</span> ${cls.section}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">استاد:</span> ${cls.teacher}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">وخت:</span> ${cls.shift}</div>
                    </div>
                    
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
                        <h4 style="color: #f093fb; margin-bottom: 15px;"><i class="fas fa-chart-bar"></i> احصایې</h4>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">شاګردان:</span> ${cls.studentCount}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">ګنجایش:</span> ${cls.capacity}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">مضامین:</span> ${cls.subjectCount}</div>
                        
                        <div style="margin-top: 15px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <span>ګنجایش</span>
                                <span>${Math.round(capacityPercentage)}%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${capacityPercentage}%"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px; grid-column: 1 / -1;">
                        <h4 style="color: #f093fb; margin-bottom: 15px;"><i class="fas fa-book"></i> مضامین</h4>
                        <div class="subject-tags" style="display: flex; flex-wrap: wrap; gap: 10px;">
                            ${subjectTags}
                        </div>
                    </div>
                    
                    ${
                      cls.notes
                        ? `
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px; grid-column: 1 / -1;">
                        <h4 style="color: #f093fb; margin-bottom: 15px;"><i class="fas fa-sticky-note"></i> نوټ</h4>
                        <p>${cls.notes}</p>
                    </div>
                    `
                        : ""
                    }
                </div>
            </div>
            <div style="padding: 20px; border-top: 1px solid #e0e0e0; display: flex; justify-content: flex-end; gap: 15px;">
                <button onclick="printClassDetails(${cls.id})" style="background: #f093fb; color: white; border: none; padding: 10px 25px; border-radius: 8px; cursor: pointer;">
                    <i class="fas fa-print"></i> چاپ
                </button>
                <button onclick="closeModal()" style="background: #6c757d; color: white; border: none; padding: 10px 25px; border-radius: 8px; cursor: pointer;">
                    <i class="fas fa-times"></i> بندول
                </button>
            </div>
        </div>
    </div>
    `;

  document.body.insertAdjacentHTML("beforeend", detailsHtml);
}

// ===== د صنف معلومات چاپ =====
function printClassDetails(id) {
  const cls = classes.find((c) => c.id === id);
  if (!cls) return;

  const capacityPercentage = (cls.studentCount / cls.capacity) * 100;
  const subjectsList = cls.subjects.join("، ");

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د صنف معلومات - ${cls.className}</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 40px; }
            .header { text-align: center; margin-bottom: 40px; }
            h1 { color: #f093fb; }
            .section { margin-bottom: 30px; }
            .section-title { color: #f093fb; border-bottom: 2px solid #f093fb; padding-bottom: 5px; margin-bottom: 15px; }
            .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; }
            .info-row { margin-bottom: 10px; }
            .label { font-weight: bold; color: #555; }
            .progress-bar { width: 100%; height: 20px; background: #e0e0e0; border-radius: 10px; margin: 10px 0; }
            .progress-fill { height: 100%; background: #f093fb; border-radius: 10px; }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>صنف ${cls.className}</h1>
            <p>${cls.status} - ${cls.shift}</p>
        </div>
        
        <div class="section">
            <h2 class="section-title">اساسي معلومات</h2>
            <div class="info-grid">
                <div class="info-row"><span class="label">ټولګی:</span> ${cls.grade}</div>
                <div class="info-row"><span class="label">برخه:</span> ${cls.section}</div>
                <div class="info-row"><span class="label">استاد:</span> ${cls.teacher}</div>
                <div class="info-row"><span class="label">وخت:</span> ${cls.shift}</div>
            </div>
        </div>
        
        <div class="section">
            <h2 class="section-title">احصایې</h2>
            <div class="info-grid">
                <div class="info-row"><span class="label">شاګردان:</span> ${cls.studentCount}</div>
                <div class="info-row"><span class="label">ګنجایش:</span> ${cls.capacity}</div>
                <div class="info-row"><span class="label">مضامین:</span> ${cls.subjectCount}</div>
            </div>
            <div class="info-row">
                <span class="label">ګنجایش:</span> ${Math.round(capacityPercentage)}%
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${capacityPercentage}%"></div>
                </div>
            </div>
        </div>
        
        <div class="section">
            <h2 class="section-title">مضامین</h2>
            <p>${subjectsList}</p>
        </div>
        
        ${
          cls.notes
            ? `
        <div class="section">
            <h2 class="section-title">نوټ</h2>
            <p>${cls.notes}</p>
        </div>
        `
            : ""
        }
    </body>
    </html>
    `);
  printWindow.document.close();
  printWindow.print();
}

// ===== د صنف لرې کول =====
function deleteClass(id) {
  if (confirm("آیا تاسو ډاډه یاست چې غواړئ دا صنف لرې کړئ؟")) {
    classes = classes.filter((c) => c.id !== id);
    filteredClasses = [...classes];

    const totalPages = Math.ceil(filteredClasses.length / rowsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage = totalPages;
    }

    displayClasses();
    updateStats();
    showMessage("success", "صنف په بریالیتوب سره لرې شو!");
  }
}

// ===== راپور چاپ =====
function printReport() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د ټولو صنفونو راپور</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #f093fb; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
            .status-active { color: #00b09b; }
            .status-inactive { color: #f55; }
        </style>
    </head>
    <body>
        <h1 style="text-align: center;">د ټولو صنفونو راپور</h1>
        <table>
            <thead>
                <tr>
                    <th>صنف</th>
                    <th>استاد</th>
                    <th>شاګردان</th>
                    <th>ګنجایش</th>
                    <th>مضامین</th>
                    <th>حالت</th>
                </tr>
            </thead>
            <tbody>
                ${classes
                  .map(
                    (c) => `
                    <tr>
                        <td><strong>${c.className}</strong></td>
                        <td>${c.teacher}</td>
                        <td>${c.studentCount}</td>
                        <td>${c.capacity}</td>
                        <td>${c.subjectCount}</td>
                        <td class="${c.status === "فعال" ? "status-active" : "status-inactive"}">${c.status}</td>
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
