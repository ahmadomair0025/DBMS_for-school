// ===== د استادانو معلومات =====
let teachers = [
  {
    id: 1,
    firstName: "احمد",
    lastName: "کریم",
    fatherName: "محمد",
    tazkiraNo: "۱۲۳۴۵۶",
    degree: "دوکتورا",
    address: "کابل، کارته نو",
    phone: "۰۷۸۶۱۲۳۴۵۶",
    subject: "ریاضی",
    photo:
      "https://ui-avatars.com/api/?name=احمد+کریم&background=00b09b&color=fff&size=100",
  },
  {
    id: 2,
    firstName: "محمد",
    lastName: "حسن",
    fatherName: "علی",
    tazkiraNo: "۷۸۹۰۱۲",
    degree: "ماستري",
    address: "هرات، انجیل",
    phone: "۰۷۸۹۸۷۶۵۴۳",
    subject: "فزیک",
    photo:
      "https://ui-avatars.com/api/?name=محمد+حسن&background=4facfe&color=fff&size=100",
  },
  {
    id: 3,
    firstName: "زهرا",
    lastName: "رحمانی",
    fatherName: "رحمان",
    tazkiraNo: "۳۴۵۶۷۸",
    degree: "لیسانس",
    address: "بلخ، مرکز",
    phone: "۰۷۷۱۲۳۴۵۶۷",
    subject: "بیولوژی",
    photo:
      "https://ui-avatars.com/api/?name=زهرا+رحمانی&background=a55eea&color=fff&size=100",
  },
  {
    id: 4,
    firstName: "فاطمه",
    lastName: "کریمی",
    fatherName: "حسین",
    tazkiraNo: "۹۰۱۲۳۴",
    degree: "ماستري",
    address: "ننګرهار، بهسود",
    phone: "۰۷۸۸۸۸۸۸۸۸",
    subject: "کیمیا",
    photo:
      "https://ui-avatars.com/api/?name=فاطمه+کریمی&background=f093fb&color=fff&size=100",
  },
];

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 10;
let filteredTeachers = [...teachers];
let currentEditId = null; // د Edit لپاره

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه بار شوه - استادان");
  displayTeachers();
  updateStats();

  // د فلتر بیا تنظیم تڼۍ
  const resetBtn = document.querySelector(".btn-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetFilters);
  }
});

// ===== د استادانو ښودل =====
function displayTeachers() {
  console.log("displayTeachers فنکشن اجرا شو");
  const tbody = document.getElementById("teachersTableBody");

  if (!tbody) {
    console.error("teachersTableBody ونه موندل شو!");
    return;
  }

  console.log("تعداد استادان:", filteredTeachers.length);

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedTeachers = filteredTeachers.slice(start, end);

  tbody.innerHTML = "";

  if (paginatedTeachers.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="10" class="empty-table"><i class="fas fa-users-slash"></i><br>هیڅ استاد ونه موندل شو</td></tr>';
    return;
  }

  paginatedTeachers.forEach((teacher) => {
    const degreeClass =
      teacher.degree === "لیسانس"
        ? "degree-bachelor"
        : teacher.degree === "ماستري"
          ? "degree-master"
          : "degree-phd";

    // د تصویر تایید - که photo موجود نه وي، نوی جوړ کړئ
    const photoUrl =
      teacher.photo && teacher.photo !== ""
        ? teacher.photo
        : `https://ui-avatars.com/api/?name=${teacher.firstName}+${teacher.lastName}&background=00b09b&color=fff&size=100`;

    const row = document.createElement("tr");
    row.innerHTML = `
            <td>
                <img src="${photoUrl}" 
                     class="teacher-thumb" 
                     alt="${teacher.firstName} ${teacher.lastName}"
                     onerror="this.src='https://ui-avatars.com/api/?name=${teacher.firstName}+${teacher.lastName}&background=00b09b&color=fff&size=100'">
            </td>
            <td>${teacher.firstName}</td>
            <td>${teacher.lastName}</td>
            <td>${teacher.fatherName}</td>
            <td>${teacher.tazkiraNo}</td>
            <td><span class="degree-badge ${degreeClass}">${teacher.degree}</span></td>
            <td>${teacher.address || "-"}</td>
            <td>${teacher.phone || "-"}</td>
            <td><span class="subject-badge">${teacher.subject}</span></td>
            <td>
                <button class="action-btn view-btn" onclick="viewTeacherDetails(${teacher.id})" title="کتل">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn edit-btn" onclick="openEditTeacherModal(${teacher.id})" title="سمول">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" onclick="deleteTeacher(${teacher.id})" title="لرې کول">
                    <i class="fas fa-trash"></i>
                </button>
                <button class="action-btn print-btn" onclick="printTeacher(${teacher.id})" title="چاپ">
                    <i class="fas fa-print"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });

  updatePagination();
}

// ===== د مخونو شمېر تازه کول =====
function updatePagination() {
  const total = filteredTeachers.length;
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
function searchTeachers() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();

  if (searchTerm === "") {
    filteredTeachers = [...teachers];
  } else {
    filteredTeachers = teachers.filter((teacher) => {
      return (
        teacher.firstName.includes(searchTerm) ||
        teacher.lastName.includes(searchTerm) ||
        (teacher.phone && teacher.phone.includes(searchTerm))
      );
    });
  }

  currentPage = 1;
  displayTeachers();
  updateStats();
}

// ===== فلتر =====
function filterTeachers() {
  const subjectFilter = document.getElementById("subjectFilter").value;
  const degreeFilter = document.getElementById("degreeFilter").value;

  filteredTeachers = teachers.filter((teacher) => {
    let match = true;
    if (subjectFilter && teacher.subject !== subjectFilter) match = false;
    if (degreeFilter && teacher.degree !== degreeFilter) match = false;
    return match;
  });

  currentPage = 1;
  displayTeachers();
  updateStats();
}

// ===== فلتر د مضمون له مخې =====
function filterBySubject(subject) {
  const subjectFilter = document.getElementById("subjectFilter");
  if (subjectFilter) {
    subjectFilter.value = subject;
  }
  filterTeachers();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  const searchInput = document.getElementById("searchInput");
  const subjectFilter = document.getElementById("subjectFilter");
  const degreeFilter = document.getElementById("degreeFilter");

  if (searchInput) searchInput.value = "";
  if (subjectFilter) subjectFilter.value = "";
  if (degreeFilter) degreeFilter.value = "";

  filteredTeachers = [...teachers];
  currentPage = 1;
  displayTeachers();
  updateStats();
}

// ===== احصایې تازه کول =====
function updateStats() {
  const totalElement = document.getElementById("totalTeachers");
  const bachelorElement = document.getElementById("bachelorCount");
  const masterElement = document.getElementById("masterCount");
  const phdElement = document.getElementById("phdCount");
  const presentElement = document.getElementById("todayPresent");

  if (totalElement) totalElement.innerHTML = teachers.length;

  const bachelorCount = teachers.filter((t) => t.degree === "لیسانس").length;
  const masterCount = teachers.filter((t) => t.degree === "ماستري").length;
  const phdCount = teachers.filter((t) => t.degree === "دوکتورا").length;

  if (bachelorElement) bachelorElement.innerHTML = bachelorCount;
  if (masterElement) masterElement.innerHTML = masterCount;
  if (phdElement) phdElement.innerHTML = phdCount;
  if (presentElement)
    presentElement.innerHTML = Math.floor(Math.random() * teachers.length) || 0;
}

// ===== مخونو حرکت =====
function nextPage() {
  const totalPages = Math.ceil(filteredTeachers.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayTeachers();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayTeachers();
  }
}

// ===== مودال فعالیتونه =====
function openAddTeacherModal() {
  currentEditId = null;
  const modal = document.getElementById("teacherModal");
  if (modal) {
    modal.classList.add("active");
    const form = document.getElementById("teacherForm");
    if (form) form.reset();
    const header = document.querySelector("#teacherModal .modal-header h2");
    if (header)
      header.innerHTML = '<i class="fas fa-user-plus"></i> ثبت نوی استاد';
    const saveBtn = document.querySelector("#teacherModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "ثبت استاد";
  }
}

function openEditTeacherModal(id) {
  const teacher = teachers.find((t) => t.id === id);
  if (!teacher) return;

  currentEditId = id;

  // فورم ډکول
  const firstNameInput = document.getElementById("firstName");
  const lastNameInput = document.getElementById("lastName");
  const fatherNameInput = document.getElementById("fatherName");
  const tazkiraNoInput = document.getElementById("tazkiraNo");
  const degreeSelect = document.getElementById("degree");
  const phoneInput = document.getElementById("phone");
  const addressInput = document.getElementById("address");
  const subjectSelect = document.getElementById("subject");

  if (firstNameInput) firstNameInput.value = teacher.firstName;
  if (lastNameInput) lastNameInput.value = teacher.lastName;
  if (fatherNameInput) fatherNameInput.value = teacher.fatherName;
  if (tazkiraNoInput) tazkiraNoInput.value = teacher.tazkiraNo;
  if (degreeSelect) degreeSelect.value = teacher.degree;
  if (phoneInput) phoneInput.value = teacher.phone || "";
  if (addressInput) addressInput.value = teacher.address || "";
  if (subjectSelect) subjectSelect.value = teacher.subject;

  const modal = document.getElementById("teacherModal");
  if (modal) {
    modal.classList.add("active");
    const header = document.querySelector("#teacherModal .modal-header h2");
    if (header) header.innerHTML = '<i class="fas fa-edit"></i> سمول استاد';
    const saveBtn = document.querySelector("#teacherModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "تازه کول";
  }
}

function closeModal() {
  const modal = document.getElementById("teacherModal");
  if (modal) modal.classList.remove("active");

  const detailsModal = document.getElementById("teacherDetailsModal");
  if (detailsModal) {
    detailsModal.style.display = "none";
    detailsModal.remove();
  }

  currentEditId = null;
}

// ===== د استاد ثبتول یا تازه کول =====
function saveTeacher(event) {
  event.preventDefault();

  const firstNameInput = document.getElementById("firstName");
  const lastNameInput = document.getElementById("lastName");
  const tazkiraNoInput = document.getElementById("tazkiraNo");

  if (!firstNameInput || !lastNameInput || !tazkiraNoInput) {
    showMessage("error", "د فورم عناصر ونه موندل شول");
    return;
  }

  const firstName = firstNameInput.value;
  const lastName = lastNameInput.value;
  const tazkiraNo = tazkiraNoInput.value;

  if (!firstName || !lastName || !tazkiraNo) {
    showMessage("error", "مهرباني وکړئ ټول اړین معلومات ډک کړئ");
    return;
  }

  // د عکس فایل
  const photoFile = document.getElementById("photo")?.files[0];
  let photoUrl;

  if (photoFile) {
    // که نوی عکس انتخاب شوی وي
    photoUrl = URL.createObjectURL(photoFile);
  } else if (currentEditId) {
    // که Edit موډ وي او عکس نه وي بدل شوی، پخوانی عکس وساتئ
    const existingTeacher = teachers.find((t) => t.id === currentEditId);
    photoUrl = existingTeacher
      ? existingTeacher.photo
      : `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=00b09b&color=fff&size=100`;
  } else {
    // نوی استاد، د Avatar لینک جوړ کړئ
    photoUrl = `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=00b09b&color=fff&size=100`;
  }

  const teacherData = {
    firstName: firstName,
    lastName: lastName,
    fatherName: document.getElementById("fatherName")?.value || "",
    tazkiraNo: tazkiraNo,
    degree: document.getElementById("degree")?.value || "لیسانس",
    phone: document.getElementById("phone")?.value || "",
    address: document.getElementById("address")?.value || "",
    subject: document.getElementById("subject")?.value || "ریاضی",
    photo: photoUrl,
  };

  if (currentEditId) {
    // تازه کول (Edit)
    const index = teachers.findIndex((t) => t.id === currentEditId);
    if (index !== -1) {
      teachers[index] = { ...teachers[index], ...teacherData };
      showMessage("success", "د استاد معلومات تازه شول!");
    }
  } else {
    // نوی ثبت
    const newTeacher = {
      id: teachers.length + 1,
      ...teacherData,
    };
    teachers.push(newTeacher);
    showMessage("success", "استاد په بریالیتوب سره ثبت شو!");
  }

  filteredTeachers = [...teachers];
  closeModal();
  displayTeachers();
  updateStats();
}

// ===== د استاد بشپړ معلومات کتل =====
function viewTeacherDetails(id) {
  const teacher = teachers.find((t) => t.id === id);
  if (!teacher) return;

  const photoUrl =
    teacher.photo && teacher.photo !== ""
      ? teacher.photo
      : `https://ui-avatars.com/api/?name=${teacher.firstName}+${teacher.lastName}&background=00b09b&color=fff&size=100`;

  // د پخواني موډل لرې کول که موجود وي
  const existingModal = document.getElementById("teacherDetailsModal");
  if (existingModal) {
    existingModal.remove();
  }

  const detailsHtml = `
    <div class="details-modal" id="teacherDetailsModal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 3000; align-items: center; justify-content: center;">
      <div class="student-details-modal" style="background: white; width: 90%; max-width: 800px; border-radius: 20px; max-height: 90vh; overflow-y: auto;">
        <div class="student-details-header" style="background: linear-gradient(135deg, #00b09b, #96c93d); color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center; border-radius: 20px 20px 0 0;">
          <h2><i class="fas fa-chalkboard-teacher"></i> د استاد بشپړ معلومات</h2>
          <button class="close-details-btn" onclick="closeModal()" style="background: none; border: none; color: white; font-size: 2em; cursor: pointer;">&times;</button>
        </div>
        <div class="student-details-body" style="padding: 25px;">
          <div class="student-photo-section" style="text-align: center; margin-bottom: 30px;">
            <img src="${photoUrl}" 
                 style="width: 120px; height: 120px; border-radius: 60px; border: 4px solid #00b09b; object-fit: cover; margin-bottom: 15px;"
                 alt="${teacher.firstName} ${teacher.lastName}"
                 onerror="this.src='https://ui-avatars.com/api/?name=${teacher.firstName}+${teacher.lastName}&background=00b09b&color=fff&size=100'">
            <h3 style="font-size: 1.5em; color: #333;">${teacher.firstName} ${teacher.lastName}</h3>
            <span class="subject-badge" style="background: #00b09b; color: white; padding: 5px 20px; border-radius: 20px; display: inline-block;">${teacher.subject}</span>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
            <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
              <h4 style="color: #00b09b; margin-bottom: 15px;"><i class="fas fa-id-card"></i> شخصي معلومات</h4>
              <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">نوم:</span> ${teacher.firstName}</div>
              <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">تخلص:</span> ${teacher.lastName}</div>
              <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">پلار نوم:</span> ${teacher.fatherName}</div>
              <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">تذکره نمبر:</span> ${teacher.tazkiraNo}</div>
            </div>
            
            <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
              <h4 style="color: #00b09b; margin-bottom: 15px;"><i class="fas fa-graduation-cap"></i> مسلکي معلومات</h4>
              <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">درجه:</span> ${teacher.degree}</div>
              <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">مضمون:</span> ${teacher.subject}</div>
              <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">موبایل:</span> ${teacher.phone || "-"}</div>
              <div style="margin-bottom: 10px;"><span style="font-weight: bold; color: #555;">آدرس:</span> ${teacher.address || "-"}</div>
            </div>
          </div>
        </div>
        <div style="padding: 20px; border-top: 1px solid #e0e0e0; display: flex; justify-content: flex-end; gap: 15px;">
          <button onclick="printTeacherDetails(${teacher.id})" style="background: #00b09b; color: white; border: none; padding: 10px 25px; border-radius: 8px; cursor: pointer;">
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

// ===== د استاد معلومات چاپ =====
function printTeacherDetails(id) {
  const teacher = teachers.find((t) => t.id === id);
  if (!teacher) return;

  const photoUrl =
    teacher.photo && teacher.photo !== ""
      ? teacher.photo
      : `https://ui-avatars.com/api/?name=${teacher.firstName}+${teacher.lastName}&background=00b09b&color=fff&size=100`;

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د استاد معلومات - ${teacher.firstName} ${teacher.lastName}</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            .header { text-align: center; margin-bottom: 30px; }
            .photo { width: 120px; height: 120px; border-radius: 60px; margin-bottom: 15px; }
            h1 { color: #00b09b; }
            .info { margin: 15px 0; }
            .section { margin-bottom: 25px; }
            .section-title { color: #00b09b; border-bottom: 2px solid #00b09b; padding-bottom: 5px; }
            .label { font-weight: bold; color: #555; }
        </style>
    </head>
    <body>
        <div class="header">
            <img src="${photoUrl}" class="photo" alt="${teacher.firstName}" onerror="this.src='https://ui-avatars.com/api/?name=${teacher.firstName}+${teacher.lastName}&background=00b09b&color=fff&size=100'">
            <h1>${teacher.firstName} ${teacher.lastName}</h1>
            <span style="background: #00b09b; color: white; padding: 5px 20px; border-radius: 20px;">${teacher.subject}</span>
        </div>
        
        <div class="section">
            <h2 class="section-title">شخصي معلومات</h2>
            <div class="info"><span class="label">پلار نوم:</span> ${teacher.fatherName}</div>
            <div class="info"><span class="label">تذکره نمبر:</span> ${teacher.tazkiraNo}</div>
        </div>
        
        <div class="section">
            <h2 class="section-title">مسلکي معلومات</h2>
            <div class="info"><span class="label">درجه:</span> ${teacher.degree}</div>
            <div class="info"><span class="label">مضمون:</span> ${teacher.subject}</div>
            <div class="info"><span class="label">موبایل:</span> ${teacher.phone || "-"}</div>
            <div class="info"><span class="label">آدرس:</span> ${teacher.address || "-"}</div>
        </div>
    </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
}

// ===== د استاد لرې کول =====
function deleteTeacher(id) {
  if (confirm("آیا تاسو ډاډه یاست چې غواړئ دا استاد لرې کړئ؟")) {
    teachers = teachers.filter((t) => t.id !== id);
    filteredTeachers = [...teachers];

    // د پاڼې شمېر سمول
    const totalPages = Math.ceil(filteredTeachers.length / rowsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage = totalPages;
    }

    displayTeachers();
    updateStats();
    showMessage("success", "استاد په بریالیتوب سره لرې شو!");
  }
}

// ===== د استاد چاپ =====
function printTeacher(id) {
  printTeacherDetails(id);
}

// ===== راپور چاپ =====
function printReport() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د ټولو استادانو راپور</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #00b09b; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
            .subject-badge { background: #00b09b; color: white; padding: 2px 8px; border-radius: 20px; display: inline-block; }
        </style>
    </head>
    <body>
        <h1 style="text-align: center;">د ټولو استادانو راپور</h1>
        <table>
            <thead>
                <tr>
                    <th>نوم</th>
                    <th>تخلص</th>
                    <th>مضمون</th>
                    <th>موبایل</th>
                </tr>
            </thead>
            <tbody>
              ${teachers
                .map(
                  (t) => `
                  <tr>
                      <td>${t.firstName}</td>
                      <td>${t.lastName}</td>
                      <td><span class="subject-badge">${t.subject}</span></td>
                      <td>${t.phone || "-"}</td>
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
