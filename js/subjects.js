// ===== د مضامینو معلومات =====
let subjects = [
  {
    id: 1,
    name: "ریاضی",
    category: "علمي",
    grades: ["۷", "۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 12,
    teacherCount: 8,
    weeklyHours: 5,
    color: "#4facfe",
    icon: "fas fa-calculator",
    status: "فعال",
    description: "د ریاضیاتو عمومي مضمون د ټولو ټولګیو لپاره",
  },
  {
    id: 2,
    name: "فزیک",
    category: "علمي",
    grades: ["۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 8,
    teacherCount: 5,
    weeklyHours: 4,
    color: "#00b09b",
    icon: "fas fa-flask",
    status: "فعال",
    description: "د فزیک عمومي مضمون د ساینسي څانګې لپاره",
  },
  {
    id: 3,
    name: "کیمیا",
    category: "علمي",
    grades: ["۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 7,
    teacherCount: 4,
    weeklyHours: 4,
    color: "#a55eea",
    icon: "fas fa-flask",
    status: "فعال",
    description: "د کیمیا عمومي مضمون",
  },
  {
    id: 4,
    name: "بیولوژی",
    category: "علمي",
    grades: ["۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 9,
    teacherCount: 5,
    weeklyHours: 4,
    color: "#f093fb",
    icon: "fas fa-dna",
    status: "فعال",
    description: "د ژوند پوهنې مضمون",
  },
  {
    id: 5,
    name: "پښتو",
    category: "ژبې",
    grades: ["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 15,
    teacherCount: 12,
    weeklyHours: 4,
    color: "#f55",
    icon: "fas fa-language",
    status: "فعال",
    description: "د پښتو ژبې او ادبیاتو مضمون",
  },
  {
    id: 6,
    name: "دری",
    category: "ژبې",
    grades: ["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 14,
    teacherCount: 10,
    weeklyHours: 4,
    color: "#ff9f43",
    icon: "fas fa-language",
    status: "فعال",
    description: "د دری ژبې او ادبیاتو مضمون",
  },
  {
    id: 7,
    name: "انګلیسي",
    category: "ژبې",
    grades: ["۴", "۵", "۶", "۷", "۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 10,
    teacherCount: 8,
    weeklyHours: 4,
    color: "#1abc9c",
    icon: "fas fa-language",
    status: "فعال",
    description: "د انګلیسي ژبې مضمون",
  },
  {
    id: 8,
    name: "اسلامیات",
    category: "اسلامي",
    grades: ["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 12,
    teacherCount: 8,
    weeklyHours: 3,
    color: "#2ecc71",
    icon: "fas fa-quran",
    status: "فعال",
    description: "د اسلامي علومو مضمون",
  },
  {
    id: 9,
    name: "تاریخ",
    category: "ادبي",
    grades: ["۶", "۷", "۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 6,
    teacherCount: 4,
    weeklyHours: 3,
    color: "#e67e22",
    icon: "fas fa-history",
    status: "فعال",
    description: "د تاریخ عمومي مضمون",
  },
  {
    id: 10,
    name: "جغرافیه",
    category: "ادبي",
    grades: ["۶", "۷", "۸", "۹", "۱۰", "۱۱", "۱۲"],
    bookCount: 6,
    teacherCount: 4,
    weeklyHours: 3,
    color: "#3498db",
    icon: "fas fa-globe",
    status: "فعال",
    description: "د جغرافیې مضمون",
  },
];

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 6; // په هر مخ کې ۶ کارډونه
let filteredSubjects = [...subjects];
let currentEditId = null;

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  displaySubjects();
  updateStats();

  // د فلتر بیا تنظیم تڼۍ
  const resetBtn = document.querySelector(".btn-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetFilters);
  }
});

// ===== د مضامینو ښودل =====
function displaySubjects() {
  const grid = document.getElementById("subjectsGrid");
  if (!grid) return;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedSubjects = filteredSubjects.slice(start, end);

  grid.innerHTML = "";

  if (paginatedSubjects.length === 0) {
    grid.innerHTML =
      '<div class="empty-grid"><i class="fas fa-flask"></i><br>هیڅ مضمون ونه موندل شو</div>';
    return;
  }

  paginatedSubjects.forEach((subject) => {
    const statusClass =
      subject.status === "فعال" ? "status-active" : "status-inactive";

    // د ټولګیو ټګونه (یوازې لومړی ۳)
    const gradeTags = subject.grades
      .slice(0, 5)
      .map((grade) => `<span class="grade-tag">${grade}</span>`)
      .join("");

    const moreGrades =
      subject.grades.length > 5
        ? `<span class="grade-tag">+${subject.grades.length - 5}</span>`
        : "";

    const card = document.createElement("div");
    card.className = "subject-card";
    card.innerHTML = `
            <div class="subject-icon" style="background: ${subject.color}">
                <i class="${subject.icon}"></i>
            </div>
            <h3 class="subject-name">${subject.name}</h3>
            <span class="subject-category">${subject.category}</span>
            
            <div class="subject-stats-mini">
                <div class="stat-mini">
                    <span class="value">${subject.bookCount}</span>
                    <span class="label">کتابونه</span>
                </div>
                <div class="stat-mini">
                    <span class="value">${subject.teacherCount}</span>
                    <span class="label">استادان</span>
                </div>
                <div class="stat-mini">
                    <span class="value">${subject.weeklyHours}</span>
                    <span class="label">ساعتونه</span>
                </div>
            </div>
            
            <div class="grades-list">
                <h4>ټولګي:</h4>
                <div class="grade-tags">
                    ${gradeTags}
                    ${moreGrades}
                </div>
            </div>
            
            <p class="description-text">${subject.description || "توضیحات نشته"}</p>
            
            <span class="status-badge ${statusClass}">${subject.status}</span>
            
            <div class="subject-footer">
                <button class="subject-action-btn view-subject-btn" onclick="viewSubjectDetails(${subject.id})">
                    <i class="fas fa-eye"></i> کتل
                </button>
                <button class="subject-action-btn edit-subject-btn" onclick="editSubject(${subject.id})">
                    <i class="fas fa-edit"></i> سمول
                </button>
                <button class="subject-action-btn delete-subject-btn" onclick="deleteSubject(${subject.id})">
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
  const total = filteredSubjects.length;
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
function searchSubjects() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();

  if (searchTerm === "") {
    filteredSubjects = [...subjects];
  } else {
    filteredSubjects = subjects.filter((subject) => {
      return (
        subject.name.includes(searchTerm) ||
        subject.category.includes(searchTerm) ||
        subject.description.includes(searchTerm)
      );
    });
  }

  currentPage = 1;
  displaySubjects();
}

// ===== فلتر =====
function filterSubjects() {
  const gradeFilter = document.getElementById("gradeFilter").value;
  const categoryFilter = document.getElementById("categoryFilter").value;

  filteredSubjects = subjects.filter((subject) => {
    let match = true;

    if (gradeFilter && gradeFilter !== "ټول") {
      if (!subject.grades.includes(gradeFilter)) match = false;
    }

    if (categoryFilter && subject.category !== categoryFilter) match = false;

    return match;
  });

  currentPage = 1;
  displaySubjects();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  const searchInput = document.getElementById("searchInput");
  const gradeFilter = document.getElementById("gradeFilter");
  const categoryFilter = document.getElementById("categoryFilter");

  if (searchInput) searchInput.value = "";
  if (gradeFilter) gradeFilter.value = "";
  if (categoryFilter) categoryFilter.value = "";

  filteredSubjects = [...subjects];
  currentPage = 1;
  displaySubjects();
}

// ===== احصایې تازه کول =====
function updateStats() {
  document.getElementById("totalSubjects").innerHTML = subjects.length;

  // ټول کتابونه
  const totalBooks = subjects.reduce(
    (sum, subject) => sum + subject.bookCount,
    0,
  );
  document.getElementById("totalBooks").innerHTML = totalBooks;

  // ټول استادان (مجموع)
  const totalTeachers = subjects.reduce(
    (sum, subject) => sum + subject.teacherCount,
    0,
  );
  document.getElementById("totalTeachers").innerHTML = totalTeachers;

  // د کټګوریو شمېر
  const scientificCount = subjects.filter((s) => s.category === "علمي").length;
  const literaryCount = subjects.filter((s) => s.category === "ادبي").length;

  document.getElementById("scientificCount").innerHTML = scientificCount;
  document.getElementById("literaryCount").innerHTML = literaryCount;
}

// ===== مخونو حرکت =====
function nextPage() {
  const totalPages = Math.ceil(filteredSubjects.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displaySubjects();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displaySubjects();
  }
}

// ===== مودال فعالیتونه =====
function openAddSubjectModal() {
  currentEditId = null;
  const modal = document.getElementById("subjectModal");
  if (modal) {
    modal.classList.add("active");
    const form = document.getElementById("subjectForm");
    if (form) form.reset();
    const header = document.querySelector("#subjectModal .modal-header h2");
    if (header)
      header.innerHTML = '<i class="fas fa-plus-circle"></i> ثبت نوی مضمون';
    const saveBtn = document.querySelector("#subjectModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "ثبت مضمون";
  }
}

function closeModal() {
  const modal = document.getElementById("subjectModal");
  if (modal) modal.classList.remove("active");

  const detailsModal = document.getElementById("subjectDetailsModal");
  if (detailsModal) {
    detailsModal.style.display = "none";
    detailsModal.remove();
  }

  currentEditId = null;
}

// ===== د مضمون ثبتول یا تازه کول =====
function saveSubject(event) {
  event.preventDefault();

  const name = document.getElementById("subjectName").value;
  const category = document.getElementById("category").value;

  if (!name || !category) {
    showMessage("error", "مهرباني وکړئ ټول اړین معلومات ډک کړئ");
    return;
  }

  // د انتخاب شویو ټولګیو ترلاسه کول
  const gradeSelect = document.getElementById("grades");
  const selectedGrades = Array.from(gradeSelect.selectedOptions).map(
    (opt) => opt.value,
  );

  const subjectData = {
    name: name,
    category: category,
    grades: selectedGrades.length > 0 ? selectedGrades : ["ټول"],
    bookCount: parseInt(document.getElementById("bookCount").value) || 0,
    teacherCount: parseInt(document.getElementById("teacherCount").value) || 0,
    weeklyHours: parseInt(document.getElementById("weeklyHours").value) || 0,
    color: document.getElementById("color").value,
    icon: document.getElementById("icon").value,
    status: document.getElementById("status").value,
    description: document.getElementById("description").value,
  };

  if (currentEditId) {
    // تازه کول (Edit)
    const index = subjects.findIndex((s) => s.id === currentEditId);
    if (index !== -1) {
      subjects[index] = { ...subjects[index], ...subjectData };
      showMessage("success", "د مضمون معلومات تازه شول!");
    }
  } else {
    // نوی ثبت
    const newSubject = {
      id: subjects.length + 1,
      ...subjectData,
    };
    subjects.push(newSubject);
    showMessage("success", "مضمون په بریالیتوب سره ثبت شو!");
  }

  filteredSubjects = [...subjects];
  closeModal();
  displaySubjects();
  updateStats();
}

// ===== د مضمون سمول =====
function editSubject(id) {
  const subject = subjects.find((s) => s.id === id);
  if (!subject) return;

  currentEditId = id;

  // فورم ډکول
  document.getElementById("subjectName").value = subject.name;
  document.getElementById("category").value = subject.category;

  // د ټولګیو انتخاب
  const gradeSelect = document.getElementById("grades");
  Array.from(gradeSelect.options).forEach((opt) => {
    opt.selected = subject.grades.includes(opt.value);
  });

  document.getElementById("bookCount").value = subject.bookCount;
  document.getElementById("teacherCount").value = subject.teacherCount;
  document.getElementById("weeklyHours").value = subject.weeklyHours;
  document.getElementById("color").value = subject.color;
  document.getElementById("icon").value = subject.icon;
  document.getElementById("status").value = subject.status;
  document.getElementById("description").value = subject.description || "";

  const modal = document.getElementById("subjectModal");
  if (modal) {
    modal.classList.add("active");
    const header = document.querySelector("#subjectModal .modal-header h2");
    if (header) header.innerHTML = '<i class="fas fa-edit"></i> سمول مضمون';
    const saveBtn = document.querySelector("#subjectModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "تازه کول";
  }
}

// ===== د مضمون بشپړ معلومات کتل =====
function viewSubjectDetails(id) {
  const subject = subjects.find((s) => s.id === id);
  if (!subject) return;

  const statusClass =
    subject.status === "فعال" ? "status-active" : "status-inactive";

  const gradeTags = subject.grades
    .map((grade) => `<span class="grade-tag">${grade}</span>`)
    .join("");

  // د پخواني موډل لرې کول که موجود وي
  const existingModal = document.getElementById("subjectDetailsModal");
  if (existingModal) {
    existingModal.remove();
  }

  const detailsHtml = `
    <div class="details-modal" id="subjectDetailsModal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 3000; align-items: center; justify-content: center;">
        <div class="student-details-modal" style="background: white; width: 90%; max-width: 800px; border-radius: 20px; max-height: 90vh; overflow-y: auto;">
            <div class="student-details-header" style="background: linear-gradient(135deg, #4facfe, #00f2fe); color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center; border-radius: 20px 20px 0 0;">
                <h2><i class="fas fa-flask"></i> د مضمون بشپړ معلومات</h2>
                <button class="close-details-btn" onclick="closeModal()" style="background: none; border: none; color: white; font-size: 2em; cursor: pointer;">&times;</button>
            </div>
            <div class="student-details-body" style="padding: 25px;">
                <div style="text-align: center; margin-bottom: 30px;">
                    <div class="subject-icon" style="background: ${subject.color}; width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; font-size: 2.5em; color: white;">
                        <i class="${subject.icon}"></i>
                    </div>
                    <h3 style="font-size: 2em; color: #333;">${subject.name}</h3>
                    <span style="background: #4facfe; color: white; padding: 5px 20px; border-radius: 20px; display: inline-block; margin: 10px;">${subject.category}</span>
                    <span class="status-badge ${statusClass}" style="margin: 10px;">${subject.status}</span>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
                        <h4 style="color: #4facfe; margin-bottom: 15px;"><i class="fas fa-info-circle"></i> اساسي معلومات</h4>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">کټګوري:</span> ${subject.category}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">د اونۍ ساعتونه:</span> ${subject.weeklyHours}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">حالت:</span> ${subject.status}</div>
                    </div>
                    
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
                        <h4 style="color: #4facfe; margin-bottom: 15px;"><i class="fas fa-chart-bar"></i> احصایې</h4>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">کتابونه:</span> ${subject.bookCount}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">استادان:</span> ${subject.teacherCount}</div>
                    </div>
                    
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px; grid-column: 1 / -1;">
                        <h4 style="color: #4facfe; margin-bottom: 15px;"><i class="fas fa-graduation-cap"></i> ټولګي</h4>
                        <div class="grade-tags" style="display: flex; flex-wrap: wrap; gap: 10px;">
                            ${gradeTags}
                        </div>
                    </div>
                    
                    ${
                      subject.description
                        ? `
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px; grid-column: 1 / -1;">
                        <h4 style="color: #4facfe; margin-bottom: 15px;"><i class="fas fa-sticky-note"></i> توضیحات</h4>
                        <p>${subject.description}</p>
                    </div>
                    `
                        : ""
                    }
                </div>
            </div>
            <div style="padding: 20px; border-top: 1px solid #e0e0e0; display: flex; justify-content: flex-end; gap: 15px;">
                <button onclick="printSubjectDetails(${subject.id})" style="background: #4facfe; color: white; border: none; padding: 10px 25px; border-radius: 8px; cursor: pointer;">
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

// ===== د مضمون معلومات چاپ =====
function printSubjectDetails(id) {
  const subject = subjects.find((s) => s.id === id);
  if (!subject) return;

  const gradesList = subject.grades.join("، ");

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د مضمون معلومات - ${subject.name}</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 40px; }
            .header { text-align: center; margin-bottom: 40px; }
            h1 { color: #4facfe; }
            .section { margin-bottom: 30px; }
            .section-title { color: #4facfe; border-bottom: 2px solid #4facfe; padding-bottom: 5px; margin-bottom: 15px; }
            .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; }
            .info-row { margin-bottom: 10px; }
            .label { font-weight: bold; color: #555; }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>${subject.name}</h1>
            <p>${subject.category} - ${subject.status}</p>
        </div>
        
        <div class="section">
            <h2 class="section-title">اساسي معلومات</h2>
            <div class="info-grid">
                <div class="info-row"><span class="label">کټګوري:</span> ${subject.category}</div>
                <div class="info-row"><span class="label">د اونۍ ساعتونه:</span> ${subject.weeklyHours}</div>
                <div class="info-row"><span class="label">کتابونه:</span> ${subject.bookCount}</div>
                <div class="info-row"><span class="label">استادان:</span> ${subject.teacherCount}</div>
            </div>
        </div>
        
        <div class="section">
            <h2 class="section-title">ټولګي</h2>
            <p>${gradesList}</p>
        </div>
        
        ${
          subject.description
            ? `
        <div class="section">
            <h2 class="section-title">توضیحات</h2>
            <p>${subject.description}</p>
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

// ===== د مضمون لرې کول =====
function deleteSubject(id) {
  if (confirm("آیا تاسو ډاډه یاست چې غواړئ دا مضمون لرې کړئ؟")) {
    subjects = subjects.filter((s) => s.id !== id);
    filteredSubjects = [...subjects];

    const totalPages = Math.ceil(filteredSubjects.length / rowsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage = totalPages;
    }

    displaySubjects();
    updateStats();
    showMessage("success", "مضمون په بریالیتوب سره لرې شو!");
  }
}

// ===== راپور چاپ =====
function printReport() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د ټولو مضامینو راپور</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #4facfe; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
        </style>
    </head>
    <body>
        <h1 style="text-align: center;">د ټولو مضامینو راپور</h1>
        <table>
            <thead>
                <tr>
                    <th>مضمون</th>
                    <th>کټګوري</th>
                    <th>کتابونه</th>
                    <th>استادان</th>
                    <th>ساعتونه</th>
                    <th>حالت</th>
                </tr>
            </thead>
            <tbody>
                ${subjects
                  .map(
                    (s) => `
                    <tr>
                        <td><strong>${s.name}</strong></td>
                        <td>${s.category}</td>
                        <td>${s.bookCount}</td>
                        <td>${s.teacherCount}</td>
                        <td>${s.weeklyHours}</td>
                        <td>${s.status}</td>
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
