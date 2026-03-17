// ===== د کارمندانو معلومات (معاش لرې شو) =====
let employees = [
  {
    id: 1,
    firstName: "احمد",
    fatherName: "کریم",
    grandFatherName: "محمد",
    tazkiraNo: "۱۲۳۴۵۶",
    job: "مدیر",
    department: "اداري",
    phone: "۰۷۸۶۱۲۳۴۵۶",
    address: "کابل، کارته نو",
    startDate: "۱۴۰۰/۰۱/۰۱",
    status: "فعال",
    notes: "",
    photo:
      "https://ui-avatars.com/api/?name=احمد+کریم&background=00b09b&color=fff&size=100",
  },
  {
    id: 2,
    firstName: "محمد",
    fatherName: "حسن",
    grandFatherName: "علی",
    tazkiraNo: "۷۸۹۰۱۲",
    job: "منشي",
    department: "اداري",
    phone: "۰۷۸۹۸۷۶۵۴۳",
    address: "کابل، میکروریان",
    startDate: "۱۴۰۱/۰۳/۱۵",
    status: "فعال",
    notes: "",
    photo:
      "https://ui-avatars.com/api/?name=محمد+حسن&background=6fbf73&color=fff&size=100",
  },
  {
    id: 3,
    firstName: "کریم",
    fatherName: "احمد",
    grandFatherName: "محمد",
    tazkiraNo: "۳۴۵۶۷۸",
    job: "خدمتګار",
    department: "خدمتي",
    phone: "۰۷۷۱۲۳۴۵۶۷",
    address: "کابل، پلچرخی",
    startDate: "۱۴۰۲/۰۶/۲۰",
    status: "فعال",
    notes: "",
    photo:
      "https://ui-avatars.com/api/?name=کریم+احمد&background=2e7d32&color=fff&size=100",
  },
  {
    id: 4,
    firstName: "حسن",
    fatherName: "علی",
    grandFatherName: "حسین",
    tazkiraNo: "۹۰۱۲۳۴",
    job: "چوکیدار",
    department: "امنیتي",
    phone: "۰۷۸۸۸۸۸۸۸۸",
    address: "کابل، چهارآسیاب",
    startDate: "۱۴۰۱/۰۹/۱۰",
    status: "رخصت",
    notes: "رخصت معاشي",
    photo:
      "https://ui-avatars.com/api/?name=حسن+علی&background=1b5e20&color=fff&size=100",
  },
  {
    id: 5,
    firstName: "حسین",
    fatherName: "محمد",
    grandFatherName: "احمد",
    tazkiraNo: "۵۶۷۸۹۰",
    job: "محاسب",
    department: "مالي",
    phone: "۰۷۸۹۹۹۹۹۹۹",
    address: "کابل، شېرپور",
    startDate: "۱۴۰۰/۱۱/۰۵",
    status: "غیر فعال",
    notes: "استعفا",
    photo:
      "https://ui-avatars.com/api/?name=حسین+محمد&background=66bb6a&color=fff&size=100",
  },
];

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 10;
let filteredEmployees = [...employees];
let currentEditId = null;

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  displayEmployees();
  updateStats();

  const resetBtn = document.querySelector(".btn-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetFilters);
  }
});

// ===== د کارمندانو ښودل =====
function displayEmployees() {
  const tbody = document.getElementById("employeesTableBody");
  if (!tbody) return;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedEmployees = filteredEmployees.slice(start, end);

  tbody.innerHTML = "";

  if (paginatedEmployees.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="11" class="empty-table"><i class="fas fa-user-tie"></i><br>هیڅ کارمند ونه موندل شو</td></tr>';
    return;
  }

  paginatedEmployees.forEach((employee) => {
    let statusClass = "";
    if (employee.status === "فعال") statusClass = "status-active";
    else if (employee.status === "غیر فعال") statusClass = "status-inactive";
    else statusClass = "status-leave";

    const photoUrl =
      employee.photo ||
      `https://ui-avatars.com/api/?name=${employee.firstName}+${employee.fatherName}&background=00b09b&color=fff&size=100`;

    const row = document.createElement("tr");
    row.innerHTML = `
            <td><img src="${photoUrl}" class="employee-thumb" alt="${employee.firstName}" onerror="this.src='https://ui-avatars.com/api/?name=${employee.firstName}+${employee.fatherName}&background=00b09b&color=fff&size=100'"></td>
            <td>${employee.firstName}</td>
            <td>${employee.fatherName}</td>
            <td>${employee.grandFatherName || "-"}</td>
            <td>${employee.tazkiraNo}</td>
            <td>${employee.job}</td>
            <td>${employee.department || "-"}</td>
            <td>${employee.phone || "-"}</td>
            <td>${employee.address || "-"}</td>
            <td><span class="status-badge ${statusClass}">${employee.status}</span></td>
            <td>
                <button class="action-btn view-employee-btn" onclick="viewEmployeeDetails(${employee.id})" title="کتل">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn edit-employee-btn" onclick="editEmployee(${employee.id})" title="سمول">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-employee-btn" onclick="deleteEmployee(${employee.id})" title="لرې کول">
                    <i class="fas fa-trash"></i>
                </button>
                <button class="action-btn print-employee-btn" onclick="printEmployee(${employee.id})" title="چاپ">
                    <i class="fas fa-print"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });

  updatePagination(filteredEmployees.length);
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

  const prevBtn = document.querySelectorAll(".page-btn")[0];
  const nextBtn = document.querySelectorAll(".page-btn")[1];

  if (prevBtn) {
    prevBtn.disabled = currentPage === 1;
  }
  if (nextBtn) {
    nextBtn.disabled = currentPage >= Math.ceil(total / rowsPerPage);
  }
}

// ===== مخونو حرکت =====
function nextPage() {
  const totalPages = Math.ceil(filteredEmployees.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayEmployees();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayEmployees();
  }
}

// ===== لټون =====
function searchEmployees() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();

  if (searchTerm === "") {
    filteredEmployees = [...employees];
  } else {
    filteredEmployees = employees.filter((emp) => {
      return (
        emp.firstName.toLowerCase().includes(searchTerm) ||
        emp.fatherName.toLowerCase().includes(searchTerm) ||
        emp.job.toLowerCase().includes(searchTerm)
      );
    });
  }

  currentPage = 1;
  displayEmployees();
}

// ===== فلتر =====
function filterEmployees() {
  const jobFilter = document.getElementById("jobFilter").value;
  const departmentFilter = document.getElementById("departmentFilter").value;

  filteredEmployees = employees.filter((emp) => {
    let match = true;
    if (jobFilter && emp.job !== jobFilter) match = false;
    if (departmentFilter && emp.department !== departmentFilter) match = false;
    return match;
  });

  currentPage = 1;
  displayEmployees();
  updateStats();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("jobFilter").value = "";
  document.getElementById("departmentFilter").value = "";

  filteredEmployees = [...employees];
  currentPage = 1;
  displayEmployees();
  updateStats();
}

// ===== احصایې تازه کول =====
function updateStats() {
  document.getElementById("totalEmployees").innerHTML = employees.length;

  const adminCount = employees.filter((e) => e.department === "اداري").length;
  const serviceCount = employees.filter((e) => e.department === "خدمتي").length;
  const securityCount = employees.filter(
    (e) => e.department === "امنیتي",
  ).length;

  document.getElementById("adminCount").innerHTML = adminCount;
  document.getElementById("serviceCount").innerHTML = serviceCount;
  document.getElementById("securityCount").innerHTML = securityCount;

  const todayPresent = employees.filter((e) => e.status === "فعال").length;
  document.getElementById("todayPresent").innerHTML = todayPresent;
}

// ===== مودال فعالیتونه =====
function openAddEmployeeModal() {
  currentEditId = null;
  const modal = document.getElementById("employeeModal");
  if (modal) {
    modal.classList.add("active");
    document.getElementById("employeeForm").reset();
    const header = document.querySelector("#employeeModal .modal-header h2");
    if (header)
      header.innerHTML = '<i class="fas fa-user-plus"></i> ثبت نوی کارمند';
    const saveBtn = document.querySelector("#employeeModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "ثبت کارمند";
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");

  const detailsModal = document.getElementById("employeeDetailsModal");
  if (detailsModal) {
    detailsModal.style.display = "none";
    detailsModal.remove();
  }

  if (modalId === "employeeModal") {
    currentEditId = null;
  }
}

// ===== د کارمند ثبتول =====
function saveEmployee(event) {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const fatherName = document.getElementById("fatherName").value.trim();
  const tazkiraNo = document.getElementById("tazkiraNo").value.trim();
  const job = document.getElementById("job").value.trim();

  if (!firstName || !fatherName || !tazkiraNo || !job) {
    showMessage("error", "مهرباني وکړئ ټول اړین معلومات ډک کړئ");
    return;
  }

  const photoFile = document.getElementById("photo").files[0];
  let photoUrl;

  if (photoFile) {
    photoUrl = URL.createObjectURL(photoFile);
  } else if (currentEditId) {
    const existingEmployee = employees.find((e) => e.id === currentEditId);
    photoUrl = existingEmployee
      ? existingEmployee.photo
      : `https://ui-avatars.com/api/?name=${firstName}+${fatherName}&background=00b09b&color=fff&size=100`;
  } else {
    photoUrl = `https://ui-avatars.com/api/?name=${firstName}+${fatherName}&background=00b09b&color=fff&size=100`;
  }

  const employeeData = {
    firstName: firstName,
    fatherName: fatherName,
    grandFatherName: document.getElementById("grandFatherName").value.trim(),
    tazkiraNo: tazkiraNo,
    job: job,
    department: document.getElementById("department").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    address: document.getElementById("address").value.trim(),
    startDate: document.getElementById("startDate").value.trim(),
    status: document.getElementById("status").value,
    notes: document.getElementById("notes").value.trim(),
    photo: photoUrl,
  };

  if (currentEditId) {
    const index = employees.findIndex((e) => e.id === currentEditId);
    if (index !== -1) {
      employees[index] = { ...employees[index], ...employeeData };
      showMessage("success", "د کارمند معلومات تازه شول!");
    }
  } else {
    const newEmployee = {
      id: employees.length + 1,
      ...employeeData,
    };
    employees.push(newEmployee);
    showMessage("success", "کارمند په بریالیتوب سره ثبت شو!");
  }

  filteredEmployees = [...employees];
  closeModal("employeeModal");
  displayEmployees();
  updateStats();
}

// ===== د کارمند سمول =====
function editEmployee(id) {
  const employee = employees.find((e) => e.id === id);
  if (!employee) return;

  currentEditId = id;

  document.getElementById("firstName").value = employee.firstName;
  document.getElementById("fatherName").value = employee.fatherName;
  document.getElementById("grandFatherName").value =
    employee.grandFatherName || "";
  document.getElementById("tazkiraNo").value = employee.tazkiraNo;
  document.getElementById("job").value = employee.job;
  document.getElementById("department").value = employee.department || "";
  document.getElementById("phone").value = employee.phone || "";
  document.getElementById("address").value = employee.address || "";
  document.getElementById("startDate").value = employee.startDate || "";
  document.getElementById("status").value = employee.status;
  document.getElementById("notes").value = employee.notes || "";

  const modal = document.getElementById("employeeModal");
  if (modal) {
    modal.classList.add("active");
    const header = document.querySelector("#employeeModal .modal-header h2");
    if (header) header.innerHTML = '<i class="fas fa-edit"></i> سمول کارمند';
    const saveBtn = document.querySelector("#employeeModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "تازه کول";
  }
}

// ===== د کارمند لرې کول =====
function deleteEmployee(id) {
  if (confirm("آیا تاسو ډاډه یاست چې غواړئ دا کارمند لرې کړئ؟")) {
    employees = employees.filter((e) => e.id !== id);
    filteredEmployees = [...employees];

    const totalPages = Math.ceil(filteredEmployees.length / rowsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage = totalPages;
    }

    displayEmployees();
    updateStats();
    showMessage("success", "کارمند په بریالیتوب سره لرې شو!");
  }
}

// ===== د کارمند بشپړ معلومات کتل =====
function viewEmployeeDetails(id) {
  const employee = employees.find((e) => e.id === id);
  if (!employee) return;

  const existingModal = document.getElementById("employeeDetailsModal");
  if (existingModal) {
    existingModal.remove();
  }

  const photoUrl =
    employee.photo ||
    `https://ui-avatars.com/api/?name=${employee.firstName}+${employee.fatherName}&background=00b09b&color=fff&size=100`;

  let statusClass = "";
  if (employee.status === "فعال") statusClass = "status-active";
  else if (employee.status === "غیر فعال") statusClass = "status-inactive";
  else statusClass = "status-leave";

  const detailsHtml = `
    <div class="details-modal" id="employeeDetailsModal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 3000; align-items: center; justify-content: center;">
        <div class="employee-details-modal">
            <div class="employee-details-header">
                <h2><i class="fas fa-user-tie"></i> د کارمند بشپړ معلومات</h2>
                <button class="close-details-btn" onclick="closeModal('employeeDetailsModal')" style="background: none; border: none; color: white; font-size: 2em; cursor: pointer;">&times;</button>
            </div>
            <div class="employee-details-body">
                <div class="employee-photo-section">
                    <img src="${photoUrl}" class="employee-detail-photo" alt="${employee.firstName}">
                    <h3>${employee.firstName} ${employee.fatherName}</h3>
                    <span class="status-badge ${statusClass}">${employee.status}</span>
                </div>
                
                <div class="employee-info-grid">
                    <div class="info-card">
                        <h4><i class="fas fa-id-card"></i> شخصي معلومات</h4>
                        <div class="info-row"><span class="info-label">نوم:</span> ${employee.firstName}</div>
                        <div class="info-row"><span class="info-label">پلار نوم:</span> ${employee.fatherName}</div>
                        <div class="info-row"><span class="info-label">نیکه نوم:</span> ${employee.grandFatherName || "-"}</div>
                        <div class="info-row"><span class="info-label">تذکره نمبر:</span> ${employee.tazkiraNo}</div>
                    </div>
                    
                    <div class="info-card">
                        <h4><i class="fas fa-briefcase"></i> دندې معلومات</h4>
                        <div class="info-row"><span class="info-label">دنده:</span> ${employee.job}</div>
                        <div class="info-row"><span class="info-label">څانګه:</span> ${employee.department || "-"}</div>
                        <div class="info-row"><span class="info-label">د شروع نیټه:</span> ${employee.startDate || "-"}</div>
                    </div>
                    
                    <div class="info-card">
                        <h4><i class="fas fa-address-card"></i> اړیکې</h4>
                        <div class="info-row"><span class="info-label">تلیفون:</span> ${employee.phone || "-"}</div>
                        <div class="info-row"><span class="info-label">پته:</span> ${employee.address || "-"}</div>
                    </div>
                    
                    ${
                      employee.notes
                        ? `
                    <div class="info-card" style="grid-column: 1 / -1;">
                        <h4><i class="fas fa-sticky-note"></i> یادداشت</h4>
                        <p>${employee.notes}</p>
                    </div>
                    `
                        : ""
                    }
                </div>
            </div>
            <div style="padding: 15px; border-top: 1px solid #e0e0e0; display: flex; justify-content: flex-end; gap: 12px;">
                <button onclick="printEmployee(${employee.id})" style="background: #00b09b; color: white; border: none; padding: 8px 20px; border-radius: 5px; cursor: pointer;">
                    <i class="fas fa-print"></i> چاپ
                </button>
                <button onclick="closeModal('employeeDetailsModal')" style="background: #6c757d; color: white; border: none; padding: 8px 20px; border-radius: 5px; cursor: pointer;">
                    <i class="fas fa-times"></i> بندول
                </button>
            </div>
        </div>
    </div>
    `;

  document.body.insertAdjacentHTML("beforeend", detailsHtml);
}

// ===== د کارمند چاپ =====
function printEmployee(id) {
  const employee = employees.find((e) => e.id === id);
  if (!employee) return;

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د کارمند معلومات - ${employee.firstName}</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            .header { text-align: center; margin-bottom: 25px; }
            .info { margin: 15px 0; }
            .label { font-weight: bold; color: #555; width: 100px; display: inline-block; }
        </style>
    </head>
    <body>
        <div class="header">
            <h1 style="color: #00b09b;">د کارمند معلومات</h1>
            <h2>${employee.firstName} ${employee.fatherName}</h2>
        </div>
        <div class="info">
            <p><span class="label">نیکه نوم:</span> ${employee.grandFatherName || "-"}</p>
            <p><span class="label">تذکره نمبر:</span> ${employee.tazkiraNo}</p>
            <p><span class="label">دنده:</span> ${employee.job}</p>
            <p><span class="label">څانګه:</span> ${employee.department || "-"}</p>
            <p><span class="label">تلیفون:</span> ${employee.phone || "-"}</p>
            <p><span class="label">پته:</span> ${employee.address || "-"}</p>
            <p><span class="label">د شروع نیټه:</span> ${employee.startDate || "-"}</p>
            <p><span class="label">حالت:</span> ${employee.status}</p>
            ${employee.notes ? `<p><span class="label">یادداشت:</span> ${employee.notes}</p>` : ""}
        </div>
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
