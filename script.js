/* ── POPUP ── */
function closePopup() {
  var o = document.getElementById("popup-overlay");
  o.classList.add("hidden");
  setTimeout(function () { o.style.display = "none"; }, 500);
}

/* ── THEME: based on USER's local time ── */
function applyTheme() {
  var h = new Date().getHours();
  var isDay = (h >= 6 && h < 18);
  document.documentElement.setAttribute("data-theme", isDay ? "light" : "dark");
  document.getElementById("theme-badge").textContent = isDay ? "☀️ Day Mode" : "🌙 Night Mode";
}

/* ── DUAL CLOCKS ── */
function pad(n) { return String(n).padStart(2, "0"); }

function formatTime(date) {
  return pad(date.getHours()) + ":" + pad(date.getMinutes()) + ":" + pad(date.getSeconds());
}

function updateClocks() {
  var now = new Date();

  /* Nepal Time = UTC+5:45 */
  var utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
  var nepalDate = new Date(utcMs + (5 * 3600000) + (45 * 60000));
  document.getElementById("clock-nepal").textContent = formatTime(nepalDate);

  /* User local time */
  document.getElementById("clock-user").textContent = formatTime(now);

  /* Show short timezone label */
  try {
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    var shortTz = tz.split("/").pop().replace(/_/g, " ").substring(0, 7).toUpperCase();
    document.getElementById("clock-user-label").textContent = "🌍 " + shortTz;
  } catch(e) {}
}

/* Init & intervals */
applyTheme();
updateClocks();
setInterval(updateClocks, 1000);
setInterval(applyTheme, 60000);

/* ── CONTACT FORM ── */
var form = document.getElementById("contact-form");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var n  = document.getElementById("sender-name").value.trim();
  var em = document.getElementById("sender-email").value.trim();
  var s  = document.getElementById("msg-subject").value.trim();
  var b  = document.getElementById("msg-body").value.trim();
  var st = document.getElementById("form-status");
  if (!n || !em || !s || !b) {
    st.textContent = "Please fill in all fields before sending.";
    st.className = "error";
    return;
  }
  var body = "Name: " + n + "\nEmail: " + em + "\n\n" + b;
  window.location.href = "mailto:subistakunwar@gmail.com?subject=" + encodeURIComponent(s) + "&body=" + encodeURIComponent(body);
  st.textContent = "💌 Opening your email app! If nothing opens, email: subistakunwar@gmail.com";
  st.className = "success";
  form.reset();
});