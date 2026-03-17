document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const btn = document.querySelector(".login-btn");

  // پخوانی تېروتنه لرې کول
  const oldError = document.querySelector(".error-box");
  if (oldError) oldError.remove();

  // تش انپوټ
  if (!username || !password) {
    showError("نوم او پاسورډ دواړه ضروري دي");
    return;
  }

  // د تڼی بدلون
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> انتظار...';
  btn.disabled = true;

  // ساده تایید (admin/admin123)
  setTimeout(() => {
    if (username === "admin" && password === "admin123") {
      // بریالی
      btn.innerHTML = '<i class="fas fa-check"></i> بریالی شو';
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 500);
    } else {
      // ناکام
      btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> ننوتل';
      btn.disabled = false;
      showError("نوم یا پاسورډ ناسم دی");
      document.getElementById("password").value = "";
      document.getElementById("password").focus();
    }
  }, 800);
});

function showError(text) {
  const error = document.createElement("div");
  error.className = "error-box";
  error.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${text}`;

  const form = document.getElementById("loginForm");
  form.insertBefore(error, form.firstChild);
}
