// ===== د بشپړ سیستم بک اپ معلومات =====
let backups = [
  {
    id: 1,
    name: "full_system_backup_۱۴۰۳۱۲۰۸",
    date: "۱۴۰۳/۱۲/۰۸",
    time: "۲۳:۰۰",
    size: "۵۲۰ MB",
    sections: "۸ برخې",
  },
  {
    id: 2,
    name: "full_system_backup_۱۴۰۳۱۲۰۱",
    date: "۱۴۰۳/۱۲/۰۱",
    time: "۲۳:۰۰",
    size: "۵۱۸ MB",
    sections: "۸ برخې",
  },
  {
    id: 3,
    name: "full_system_backup_۱۴۰۳۱۱۲۴",
    date: "۱۴۰۳/۱۱/۲۴",
    time: "۲۳:۰۰",
    size: "۵۱۵ MB",
    sections: "۸ برخې",
  },
  {
    id: 4,
    name: "full_system_backup_۱۴۰۳۱۱۱۷",
    date: "۱۴۰۳/۱۱/۱۷",
    time: "۲۳:۰۰",
    size: "۵۱۰ MB",
    sections: "۸ برخې",
  },
  {
    id: 5,
    name: "full_system_backup_۱۴۰۳۱۱۱۰",
    date: "۱۴۰۳/۱۱/۱۰",
    time: "۲۳:۰۰",
    size: "۵۰۵ MB",
    sections: "۸ برخې",
  },
  {
    id: 6,
    name: "full_system_backup_۱۴۰۳۱۱۰۳",
    date: "۱۴۰۳/۱۱/۰۳",
    time: "۲۳:۰۰",
    size: "۵۰۰ MB",
    sections: "۸ برخې",
  },
  {
    id: 7,
    name: "full_system_backup_۱۴۰۳۱۰۲۷",
    date: "۱۴۰۳/۱۰/۲۷",
    time: "۲۳:۰۰",
    size: "۴۹۵ MB",
    sections: "۸ برخې",
  },
  {
    id: 8,
    name: "full_system_backup_۱۴۰۳۱۰۲۰",
    date: "۱۴۰۳/۱۰/۲۰",
    time: "۲۳:۰۰",
    size: "۴۹۰ MB",
    sections: "۸ برخې",
  },
];

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 4;

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  displayBackups();
});

// ===== د بک اپونو ښودل =====
function displayBackups() {
  const tbody = document.getElementById("backupTableBody");
  if (!tbody) return;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedBackups = backups.slice(start, end);

  tbody.innerHTML = "";

  if (paginatedBackups.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="7" class="empty-table"><i class="fas fa-database"></i><br>هیڅ بک اپ نشته</td></tr>';
    return;
  }

  paginatedBackups.forEach((backup, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${start + index + 1}</td>
            <td>${backup.name}</td>
            <td>${backup.date}</td>
            <td>${backup.time}</td>
            <td>${backup.size}</td>
            <td>${backup.sections}</td>
            <td>
                <button class="action-btn download-btn" onclick="downloadBackup(${backup.id})" title="ډاونلوډ">
                    <i class="fas fa-download"></i>
                </button>
                <button class="action-btn info-btn" onclick="viewBackupDetails(${backup.id})" title="معلومات">
                    <i class="fas fa-info-circle"></i>
                </button>
                <button class="action-btn delete-btn" onclick="deleteBackup(${backup.id})" title="حذف">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });

  updatePagination();
}

// ===== د مخونو شمېر تازه کول =====
function updatePagination() {
  const total = backups.length;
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
  const totalPages = Math.ceil(backups.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayBackups();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayBackups();
  }
}

// ===== د بشپړ بک اپ جوړولو مودال =====
function createFullBackup() {
  // د نن ورځې نیټه
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  const solarYear = year - 621;

  document.getElementById("backupName").value =
    `full_system_backup_${solarYear}${month}${day}`;
  document.getElementById("createBackupModal").classList.add("active");
}

// ===== د بشپړ بک اپ پیلول =====
function startFullBackup() {
  const backupName = document.getElementById("backupName").value;
  const location = document.getElementById("backupLocation").value;
  const notes = document.getElementById("backupNotes").value;

  document.getElementById("progressContainer").style.display = "block";

  let progress = 0;
  const interval = setInterval(() => {
    progress += 5;
    document.getElementById("progressPercent").innerHTML = progress + "%";
    document.getElementById("progressFill").style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);

      setTimeout(() => {
        closeModal("createBackupModal");

        // نوی بک اپ اضافه کول
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        const hours = String(today.getHours()).padStart(2, "0");
        const minutes = String(today.getMinutes()).padStart(2, "0");

        const solarYear = year - 621;

        const newBackup = {
          id: backups.length + 1,
          name: `full_system_backup_${solarYear}${month}${day}`,
          date: `${solarYear}/${month}/${day}`,
          time: `${hours}:${minutes}`,
          size: "۵۲۰ MB",
          sections: "۸ برخې",
        };

        backups.unshift(newBackup);

        displayBackups();
        showMessage("د ټول سیستم بشپړ بک اپ په بریالیتوب سره جوړ شو!");

        document.getElementById("progressContainer").style.display = "none";
        document.getElementById("progressPercent").innerHTML = "۰٪";
        document.getElementById("progressFill").style.width = "0%";
        document.getElementById("backupNotes").value = "";
      }, 500);
    }
  }, 200);
}

// ===== د تنظیماتو خوندي کول =====
function saveSettings() {
  showMessage("تنظیمات په بریالیتوب سره خوندي شول!");
}

// ===== د بک اپ ډاونلوډ =====
function downloadBackup(id) {
  const backup = backups.find((b) => b.id === id);
  if (backup) {
    showMessage(`د "${backup.name}" ډاونلوډ پیل شو...`);
  }
}

// ===== د بک اپ تفصیل کتل =====
function viewBackupDetails(id) {
  const backup = backups.find((b) => b.id === id);
  if (!backup) return;

  alert(`د بشپړ سیستم بک اپ تفصیل:
    
نوم: ${backup.name}
نیټه: ${backup.date}
وخت: ${backup.time}
اندازه: ${backup.size}
شامل برخې: ${backup.sections}

په دې بک اپ کې شامل دي:
✅ د شاګردانو معلومات
✅ د استادانو معلومات
✅ د صنفونو معلومات
✅ د مضامینو معلومات
✅ د کتابتون معلومات
✅ د نتایجو معلومات
✅ د حاضری معلومات
✅ د کارمندانو معلومات`);
}

// ===== د بک اپ حذف =====
function deleteBackup(id) {
  if (confirm("آیا تاسو ډاډه یاست چې غواړئ دا بک اپ حذف کړئ؟")) {
    backups = backups.filter((b) => b.id !== id);

    const totalPages = Math.ceil(backups.length / rowsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage = totalPages;
    }

    displayBackups();
    showMessage("بک اپ په بریالیتوب سره حذف شو!");
  }
}

// ===== د لیست تازه کول =====
function refreshList() {
  showMessage("لیست تازه شو!");
}

// ===== د ټولو ډاونلوډ =====
function downloadAll() {
  showMessage("د ټولو بک اپونو ډاونلوډ پیل شو...");
}

// ===== مودال بندول =====
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}

// ===== د پیغام ښودل =====
function showMessage(text) {
  const messageDiv = document.createElement("div");
  messageDiv.className = "success-message";
  messageDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${text}`;

  const mainContent = document.querySelector(".main-content");
  if (mainContent) {
    mainContent.insertBefore(messageDiv, mainContent.firstChild);
  }

  setTimeout(() => messageDiv.remove(), 3000);
}
