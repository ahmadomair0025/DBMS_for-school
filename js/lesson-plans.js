// ===== د تدریسی پلانونو معلومات =====
let lessonPlans = [
  {
    id: 1,
    year: "۱۴۰۳",
    month: "وری",
    date: "۱۴۰۳/۰۱/۱۵",
    class: "۱۰",
    subject: "ریاضی",
    teacher: "احمد کریم",
    totalPages: 45,
    taughtPages: 29,
    remainingPages: 16,
    status: "فعال",
    notes: "فصل ۵: معادلات",
  },
  {
    id: 2,
    year: "۱۴۰۳",
    month: "غويی",
    date: "۱۴۰۳/۰۲/۰۵",
    class: "۹",
    subject: "فزیک",
    teacher: "محمد حسن",
    totalPages: 38,
    taughtPages: 15,
    remainingPages: 23,
    status: "فعال",
    notes: "فصل ۳: حرکت",
  },
  {
    id: 3,
    year: "۱۴۰۲",
    month: "چنګاښ",
    date: "۱۴۰۲/۰۴/۲۰",
    class: "۱۱",
    subject: "کیمیا",
    teacher: "فاطمه کریمی",
    totalPages: 52,
    taughtPages: 52,
    remainingPages: 0,
    status: "تکمیل شوی",
    notes: "",
  },
  {
    id: 4,
    year: "۱۴۰۳",
    month: "غبرګولی",
    date: "۱۴۰۳/۰۳/۱۰",
    class: "۸",
    subject: "بیولوژی",
    teacher: "زهرا رحمانی",
    totalPages: 42,
    taughtPages: 28,
    remainingPages: 14,
    status: "فعال",
    notes: "فصل ۴: د نباتاتو جوړښت",
  },
  {
    id: 5,
    year: "۱۴۰۳",
    month: "وری",
    date: "۱۴۰۳/۰۱/۲۵",
    class: "۱۲",
    subject: "پښتو",
    teacher: "احمد کریم",
    totalPages: 35,
    taughtPages: 20,
    remainingPages: 15,
    status: "ځنډول شوی",
    notes: "د امتحاناتو له امله ځنډیدلی",
  },
];

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 6;
let filteredPlans = [...lessonPlans];
let currentEditId = null;
let currentViewId = null;

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  displayPlans();
  updateStats();

  // د فلتر بیا تنظیم تڼۍ
  const resetBtn = document.querySelector(".btn-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetFilters);
  }

  // د پاتې صفحو اتومات محاسبه
  const totalPagesInput = document.getElementById("totalPages");
  const taughtPagesInput = document.getElementById("taughtPages");
  const remainingPagesInput = document.getElementById("remainingPages");

  if (totalPagesInput && taughtPagesInput && remainingPagesInput) {
    function updateRemaining() {
      const total = parseInt(totalPagesInput.value) || 0;
      const taught = parseInt(taughtPagesInput.value) || 0;
      remainingPagesInput.value = Math.max(0, total - taught);
    }

    totalPagesInput.addEventListener("input", updateRemaining);
    taughtPagesInput.addEventListener("input", updateRemaining);
  }
});

// ===== د تدریسی پلانونو ښودل =====
function displayPlans() {
  const grid = document.getElementById("plansGrid");
  if (!grid) return;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedPlans = filteredPlans.slice(start, end);

  grid.innerHTML = "";

  if (paginatedPlans.length === 0) {
    grid.innerHTML =
      '<div class="empty-grid"><i class="fas fa-chalkboard"></i><br>هیڅ تدریسی پلان ونه موندل شو</div>';
    return;
  }

  paginatedPlans.forEach((plan) => {
    const progressPercentage =
      plan.totalPages > 0
        ? Math.round((plan.taughtPages / plan.totalPages) * 100)
        : 0;

    let statusClass = "";
    if (plan.status === "فعال") statusClass = "status-active";
    else if (plan.status === "تکمیل شوی") statusClass = "status-completed";
    else statusClass = "status-paused";

    const card = document.createElement("div");
    card.className = "plan-card";
    card.innerHTML = `
            <div class="plan-header">
                <span class="plan-title">${plan.class} - ${plan.subject}</span>
                <span class="plan-status ${statusClass}">${plan.status}</span>
            </div>
            <div class="plan-body">
                <div class="plan-info">
                    <i class="fas fa-calendar"></i>
                    <span>${plan.year} - ${plan.month} (${plan.date})</span>
                </div>
                
                <div class="plan-info">
                    <i class="fas fa-chalkboard-teacher"></i>
                    <span>استاد: ${plan.teacher}</span>
                </div>
                
                <div class="progress-section">
                    <div class="progress-header">
                        <span>پرمختګ</span>
                        <span>${progressPercentage}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progressPercentage}%"></div>
                    </div>
                </div>
                
                <div class="pages-stats">
                    <div class="page-stat">
                        <span class="value">${plan.totalPages}</span>
                        <span class="label">مجموعي</span>
                    </div>
                    <div class="page-stat">
                        <span class="value">${plan.taughtPages}</span>
                        <span class="label">تدریس شوي</span>
                    </div>
                    <div class="page-stat">
                        <span class="value">${plan.remainingPages}</span>
                        <span class="label">پاتې</span>
                    </div>
                </div>
                
                ${plan.notes ? `<p style="color: #666; font-size: 0.9em; margin-top: 10px;"><i class="fas fa-sticky-note"></i> ${plan.notes}</p>` : ""}
            </div>
            <div class="plan-footer">
                <button class="plan-action-btn view-plan-btn" onclick="viewPlanDetails(${plan.id})">
                    <i class="fas fa-eye"></i> کتل
                </button>
                <button class="plan-action-btn edit-plan-btn" onclick="editPlan(${plan.id})">
                    <i class="fas fa-edit"></i> سمول
                </button>
                <button class="plan-action-btn progress-plan-btn" onclick="openProgressModal(${plan.id})">
                    <i class="fas fa-chart-line"></i> پرمختګ
                </button>
                <button class="plan-action-btn delete-plan-btn" onclick="deletePlan(${plan.id})">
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
  const total = filteredPlans.length;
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

// ===== لټون =====
function searchPlans() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();

  if (searchTerm === "") {
    filteredPlans = [...lessonPlans];
  } else {
    filteredPlans = lessonPlans.filter((plan) => {
      return (
        plan.year.includes(searchTerm) ||
        plan.month.includes(searchTerm) ||
        plan.class.includes(searchTerm) ||
        plan.subject.includes(searchTerm) ||
        plan.teacher.includes(searchTerm)
      );
    });
  }

  currentPage = 1;
  displayPlans();
  updateStats();
}

// ===== فلتر =====
function filterPlans() {
  const classFilter = document.getElementById("classFilter").value;
  const subjectFilter = document.getElementById("subjectFilter").value;
  const yearFilter = document.getElementById("yearFilter").value;
  const monthFilter = document.getElementById("monthFilter").value;

  filteredPlans = lessonPlans.filter((plan) => {
    let match = true;
    if (classFilter && plan.class !== classFilter) match = false;
    if (subjectFilter && plan.subject !== subjectFilter) match = false;
    if (yearFilter && plan.year !== yearFilter) match = false;
    if (monthFilter && plan.month !== monthFilter) match = false;
    return match;
  });

  currentPage = 1;
  displayPlans();
  updateStats();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("classFilter").value = "";
  document.getElementById("subjectFilter").value = "";
  document.getElementById("yearFilter").value = "";
  document.getElementById("monthFilter").value = "";

  filteredPlans = [...lessonPlans];
  currentPage = 1;
  displayPlans();
  updateStats();
}

// ===== احصایې تازه کول =====
function updateStats() {
  document.getElementById("totalPlans").innerHTML = lessonPlans.length;

  const activePlans = lessonPlans.filter((p) => p.status === "فعال").length;
  const completedPlans = lessonPlans.filter(
    (p) => p.status === "تکمیل شوی",
  ).length;

  document.getElementById("activePlans").innerHTML = activePlans;
  document.getElementById("completedPlans").innerHTML = completedPlans;

  const totalTaught = lessonPlans.reduce(
    (sum, plan) => sum + plan.taughtPages,
    0,
  );
  const totalRemaining = lessonPlans.reduce(
    (sum, plan) => sum + plan.remainingPages,
    0,
  );

  document.getElementById("totalTaughtPages").innerHTML = totalTaught;
  document.getElementById("remainingPages").innerHTML = totalRemaining;
}

// ===== مخونو حرکت =====
function nextPage() {
  const totalPages = Math.ceil(filteredPlans.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayPlans();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayPlans();
  }
}

// ===== مودال فعالیتونه =====
function openAddPlanModal() {
  currentEditId = null;
  const modal = document.getElementById("planModal");
  if (modal) {
    modal.classList.add("active");
    const form = document.getElementById("planForm");
    if (form) {
      form.reset();
      // اتومات پاتې صفحې محاسبه
      document.getElementById("remainingPages").value = "۰";
    }
    const header = document.querySelector("#planModal .modal-header h2");
    if (header)
      header.innerHTML =
        '<i class="fas fa-plus-circle"></i> ثبت نوی تدریسی پلان';
    const saveBtn = document.querySelector("#planModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "ثبت پلان";
  }
}

function openProgressModal(id) {
  const plan = lessonPlans.find((p) => p.id === id);
  if (!plan) return;

  currentViewId = id;

  document.getElementById("progressTaughtPages").value = plan.taughtPages;
  document.getElementById("progressRemainingPages").value = plan.remainingPages;

  document.getElementById("progressModal").classList.add("active");
}

function updateProgress(event) {
  event.preventDefault();

  const taught =
    parseInt(document.getElementById("progressTaughtPages").value) || 0;
  const plan = lessonPlans.find((p) => p.id === currentViewId);

  if (!plan) return;

  if (taught > plan.totalPages) {
    showMessage("error", "تدریس شوي صفحې د مجموعي صفحاتو څخه زیاتې نشي کیدی");
    return;
  }

  plan.taughtPages = taught;
  plan.remainingPages = plan.totalPages - taught;

  if (plan.remainingPages === 0) {
    plan.status = "تکمیل شوی";
  }

  filteredPlans = [...lessonPlans];
  closeModal("progressModal");
  displayPlans();
  updateStats();

  showMessage("success", "پرمختګ په بریالیتوب سره ثبت شو!");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");

  const detailsModal = document.getElementById("planDetailsModal");
  if (detailsModal) {
    detailsModal.style.display = "none";
    detailsModal.remove();
  }

  if (modalId === "planModal") {
    currentEditId = null;
  }
  if (modalId === "progressModal") {
    currentViewId = null;
  }
}

// ===== د پلان ثبتول یا تازه کول =====
function savePlan(event) {
  event.preventDefault();

  const year = document.getElementById("year").value.trim();
  const month = document.getElementById("month").value;
  const classVal = document.getElementById("class").value;
  const subject = document.getElementById("subject").value;
  const teacher = document.getElementById("teacher").value;

  if (!year || !month || !classVal || !subject || !teacher) {
    showMessage("error", "مهرباني وکړئ ټول اړین معلومات ډک کړئ");
    return;
  }

  const totalPages = parseInt(document.getElementById("totalPages").value) || 0;
  const taughtPages =
    parseInt(document.getElementById("taughtPages").value) || 0;
  const remainingPages = totalPages - taughtPages;

  const planData = {
    year: year,
    month: month,
    date: document.getElementById("date").value || `${year}/${month}/۰۱`,
    class: classVal,
    subject: subject,
    teacher: teacher,
    totalPages: totalPages,
    taughtPages: taughtPages,
    remainingPages: remainingPages,
    status:
      remainingPages === 0
        ? "تکمیل شوی"
        : document.getElementById("status").value,
    notes: document.getElementById("notes").value,
  };

  if (currentEditId) {
    // تازه کول (Edit)
    const index = lessonPlans.findIndex((p) => p.id === currentEditId);
    if (index !== -1) {
      lessonPlans[index] = { ...lessonPlans[index], ...planData };
      showMessage("success", "د تدریسی پلان معلومات تازه شول!");
    }
  } else {
    // نوی ثبت
    const newPlan = {
      id: lessonPlans.length + 1,
      ...planData,
    };
    lessonPlans.push(newPlan);
    showMessage("success", "تدریسی پلان په بریالیتوب سره ثبت شو!");
  }

  filteredPlans = [...lessonPlans];
  closeModal("planModal");
  displayPlans();
  updateStats();
}

// ===== د پلان سمول =====
function editPlan(id) {
  const plan = lessonPlans.find((p) => p.id === id);
  if (!plan) return;

  currentEditId = id;

  document.getElementById("year").value = plan.year;
  document.getElementById("month").value = plan.month;
  document.getElementById("date").value = plan.date;
  document.getElementById("class").value = plan.class;
  document.getElementById("subject").value = plan.subject;
  document.getElementById("teacher").value = plan.teacher;
  document.getElementById("totalPages").value = plan.totalPages;
  document.getElementById("taughtPages").value = plan.taughtPages;
  document.getElementById("remainingPages").value = plan.remainingPages;
  document.getElementById("status").value = plan.status;
  document.getElementById("notes").value = plan.notes || "";

  const modal = document.getElementById("planModal");
  if (modal) {
    modal.classList.add("active");
    const header = document.querySelector("#planModal .modal-header h2");
    if (header)
      header.innerHTML = '<i class="fas fa-edit"></i> سمول تدریسی پلان';
    const saveBtn = document.querySelector("#planModal .btn-save");
    if (saveBtn) saveBtn.innerHTML = "تازه کول";
  }
}

// ===== د پلان لرې کول =====
function deletePlan(id) {
  if (confirm("آیا تاسو ډاډه یاست چې غواړئ دا تدریسی پلان لرې کړئ؟")) {
    lessonPlans = lessonPlans.filter((p) => p.id !== id);
    filteredPlans = [...lessonPlans];

    const totalPages = Math.ceil(filteredPlans.length / rowsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage = totalPages;
    }

    displayPlans();
    updateStats();
    showMessage("success", "تدریسی پلان په بریالیتوب سره لرې شو!");
  }
}

// ===== د پلان بشپړ معلومات کتل =====
function viewPlanDetails(id) {
  const plan = lessonPlans.find((p) => p.id === id);
  if (!plan) return;

  const existingModal = document.getElementById("planDetailsModal");
  if (existingModal) {
    existingModal.remove();
  }

  const progressPercentage =
    plan.totalPages > 0
      ? Math.round((plan.taughtPages / plan.totalPages) * 100)
      : 0;

  let statusClass = "";
  if (plan.status === "فعال") statusClass = "status-active";
  else if (plan.status === "تکمیل شوی") statusClass = "status-completed";
  else statusClass = "status-paused";

  const detailsHtml = `
    <div class="details-modal" id="planDetailsModal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 3000; align-items: center; justify-content: center;">
        <div class="student-details-modal" style="background: white; width: 90%; max-width: 700px; border-radius: 20px; max-height: 90vh; overflow-y: auto;">
            <div class="student-details-header" style="background: linear-gradient(135deg, #ff9f43, #f368e0); color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center; border-radius: 20px 20px 0 0;">
                <h2><i class="fas fa-chalkboard"></i> د تدریسی پلان بشپړ معلومات</h2>
                <button class="close-details-btn" onclick="closeModal('planDetailsModal')" style="background: none; border: none; color: white; font-size: 2em; cursor: pointer;">&times;</button>
            </div>
            <div class="student-details-body" style="padding: 25px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="color: #333;">${plan.class} - ${plan.subject}</h2>
                    <span class="status-badge ${statusClass}">${plan.status}</span>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
                        <h4 style="color: #ff9f43; margin-bottom: 15px;"><i class="fas fa-info-circle"></i> اساسي معلومات</h4>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">کال:</span> ${plan.year}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">میاشت:</span> ${plan.month}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">تاریخ:</span> ${plan.date}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">ټولګی:</span> ${plan.class}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">مضمون:</span> ${plan.subject}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">استاد:</span> ${plan.teacher}</div>
                    </div>
                    
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
                        <h4 style="color: #ff9f43; margin-bottom: 15px;"><i class="fas fa-chart-bar"></i> د پرمختګ معلومات</h4>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">مجموعي صفحې:</span> ${plan.totalPages}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">تدریس شوي صفحې:</span> ${plan.taughtPages}</div>
                        <div style="margin-bottom: 10px;"><span style="font-weight: bold;">پاتې صفحې:</span> ${plan.remainingPages}</div>
                        <div style="margin-top: 15px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <span>پرمختګ</span>
                                <span>${progressPercentage}%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${progressPercentage}%"></div>
                            </div>
                        </div>
                    </div>
                    
                    ${
                      plan.notes
                        ? `
                    <div style="background: #f8f9fa; border-radius: 15px; padding: 20px; grid-column: 1 / -1;">
                        <h4 style="color: #ff9f43; margin-bottom: 15px;"><i class="fas fa-sticky-note"></i> یادداشت</h4>
                        <p>${plan.notes}</p>
                    </div>
                    `
                        : ""
                    }
                </div>
            </div>
            <div style="padding: 20px; border-top: 1px solid #e0e0e0; display: flex; justify-content: flex-end; gap: 15px;">
                <button onclick="openProgressModal(${plan.id})" style="background: #00b09b; color: white; border: none; padding: 10px 25px; border-radius: 8px; cursor: pointer;">
                    <i class="fas fa-chart-line"></i> پرمختګ ثبتول
                </button>
                <button onclick="closeModal('planDetailsModal')" style="background: #6c757d; color: white; border: none; padding: 10px 25px; border-radius: 8px; cursor: pointer;">
                    بندول
                </button>
            </div>
        </div>
    </div>
    `;

  document.body.insertAdjacentHTML("beforeend", detailsHtml);
}

// ===== راپور چاپ =====
function printReport() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د تدریسی پلانونو راپور</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #ff9f43; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
        </style>
    </head>
    <body>
        <h1 style="text-align: center;">د تدریسی پلانونو راپور</h1>
        <table>
            <thead>
                <tr>
                    <th>کال</th>
                    <th>میاشت</th>
                    <th>ټولګی</th>
                    <th>مضمون</th>
                    <th>استاد</th>
                    <th>مجموعي</th>
                    <th>تدریس شوي</th>
                    <th>پاتې</th>
                    <th>پرمختګ</th>
                </tr>
            </thead>
            <tbody>
                ${lessonPlans
                  .map((p) => {
                    const progress =
                      p.totalPages > 0
                        ? Math.round((p.taughtPages / p.totalPages) * 100)
                        : 0;
                    return `
                    <tr>
                        <td>${p.year}</td>
                        <td>${p.month}</td>
                        <td>${p.class}</td>
                        <td>${p.subject}</td>
                        <td>${p.teacher}</td>
                        <td>${p.totalPages}</td>
                        <td>${p.taughtPages}</td>
                        <td>${p.remainingPages}</td>
                        <td>${progress}%</td>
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
