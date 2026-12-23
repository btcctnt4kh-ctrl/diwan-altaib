
/* ==================================
   DIWAN ALTAIB - ADMIN JAVASCRIPT
   ================================== */

// عناصر عامة
const loginForm = document.getElementById("loginForm");
const logoutButton = document.getElementById("logoutButton");

// عرض الرسائل
function showMessage(elementId, message, isError = false) {
  const element = document.getElementById(elementId);

  if (!element) return;

  element.textContent = message;
  element.style.color = isError ? "#e58b80" : "#d4ad68";
}

// ==================================
// تسجيل الدخول - سيتم ربط Supabase
// ==================================

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    showMessage(
      "loginMessage",
      "تسجيل الدخول غير مفعّل بعد. يجب ربط Supabase أولاً.",
      true
    );
  });
}

// ==================================
// تسجيل الخروج
// ==================================

if (logoutButton) {
  logoutButton.addEventListener("click", function () {
    window.location.href = "./login.html";
  });
}

// ==================================
// إضافة قصيدة - واجهة مؤقتة
// ==================================

const addPoemForm = document.getElementById("addPoemForm");

if (addPoemForm) {
  addPoemForm.addEventListener("submit", function (event) {
    event.preventDefault();

    showMessage(
      "addPoemMessage",
      "لم تُحفظ القصيدة بعد. سيتم تفعيل الحفظ بعد ربط قاعدة البيانات.",
      true
    );
  });
}

// ==================================
// تعديل قصيدة - واجهة مؤقتة
// ==================================

const editPoemForm = document.getElementById("editPoemForm");

if (editPoemForm) {
  editPoemForm.addEventListener("submit", function (event) {
    event.preventDefault();

    showMessage(
      "editPoemMessage",
      "تعديل القصائد سيتفعّل بعد ربط قاعدة البيانات.",
      true
    );
  });
}

// ==================================
// إعدادات الموقع - واجهة مؤقتة
// ==================================

const settingsForm = document.getElementById("settingsForm");

if (settingsForm) {
  settingsForm.addEventListener("submit", function (event) {
    event.preventDefault();

    showMessage(
      "settingsMessage",
      "حفظ الإعدادات سيتفعّل بعد ربط قاعدة البيانات.",
      true
    );
  });
}

// ==================================
// تهيئة صفحات الأدمن
// ==================================

document.addEventListener("DOMContentLoaded", function () {
  console.log("Diwan Al-Tayib Admin Loaded");
});
