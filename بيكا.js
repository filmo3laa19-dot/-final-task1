// زر رسالة الترحيب
document.getElementById("welcomeBtn").addEventListener("click", function () {
  document.getElementById("welcomeMsg").textContent =
    "أهلاً وسهلاً بك في صفحتي البحثية! نتمنى لك قراءة ممتعة 🌟";
});

// زر تغيير لون الخلفية
document.getElementById("themeBtn").addEventListener("click", function () {
  document.body.classList.toggle("alt");
});

// زر إظهار/إخفاء قسم الملخص
document.getElementById("toggleBtn").addEventListener("click", function () {
  document.getElementById("summary").classList.toggle("hidden");
});
