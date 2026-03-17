// ===== د سیټینګ متغیرونه =====
let currentTab = "general";

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  loadSettings();
});

// ===== د ټب بدلول =====
function switchTab(tab) {
  currentTab = tab;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  document.getElementById(tab + "TabBtn").classList.add("active");

  document.querySelectorAll(".tab-content").forEach((content) => {
    content.style.display = "none";
  });
  document.getElementById(tab + "Section").style.display = "block";
}

// ===== د تنظیماتو خوندي کول =====
function saveSettings(section) {
  showSuccessMessage(`تنظیمات په بریالیتوب سره خوندي شول!`);
}

// ===== د ټولو تنظیماتو خوندي کول =====
function saveAllSettings() {
  showSuccessMessage("ټول تنظیمات په بریالیتوب سره خوندي شول!");
}

// ===== د بریالیتوب پیغام ښودل =====
function showSuccessMessage(message) {
  document.getElementById("successMessage").innerHTML = message;
  document.getElementById("successModal").classList.add("active");
}

// ===== د پاسورډ بدلول =====
function changePassword() {
  const newUsername = document.getElementById("newUsername").value.trim();
  const newPassword = document.getElementById("newPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (!newUsername && !newPassword && !confirmPassword) {
    showSuccessMessage("هیڅ بدلون نه دی شوی");
    return;
  }

  if (newUsername) {
    console.log("کارن نوم بدل شو:", newUsername);
  }

  if (newPassword || confirmPassword) {
    if (newPassword !== confirmPassword) {
      alert("پاسورډ او د هغه تایید سره سمون نه لري!");
      return;
    }

    if (newPassword.length < 6) {
      alert("پاسورډ باید لږترلږه ۶ توري وي!");
      return;
    }
  }

  showSuccessMessage("پاسورډ په بریالیتوب سره بدل شو!");

  document.getElementById("newUsername").value = "";
  document.getElementById("newPassword").value = "";
  document.getElementById("confirmPassword").value = "";
}

// ===== د تنظیماتو بارول =====
function loadSettings() {
  const schoolNameInput = document.getElementById("schoolName");
  if (schoolNameInput) {
    schoolNameInput.value = "کریم شهید عالی لیسه";
  }
}

// ===== مودال بندول =====
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}
