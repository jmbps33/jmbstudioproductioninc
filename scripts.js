// ======== SECTION NAVIGATION ========
function showSection(sectionId) {
  document.querySelectorAll('.section-content').forEach(section => {
    section.classList.add('hidden');
  });
  document.getElementById(sectionId).classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ======== MOBILE MENU TOGGLE ========
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('hidden');
}

// ======== CHRISTMAS COUNTDOWN ========
function updateCountdown() {
  const targetDate = new Date("Dec 25, 2025 00:00:00").getTime();
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) return;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}
setInterval(updateCountdown, 1000);

// ======== MODAL HANDLERS ========
function showBirthdayRaffleModal() {
  document.getElementById('birthdayRaffleModal').classList.remove('hidden');
}
function closeBirthdayRaffleModal() {
  document.getElementById('birthdayRaffleModal').classList.add('hidden');
}
function showMOAModal() {
  document.getElementById('moaModal').classList.remove('hidden');
}
function closeMOAModal() {
  document.getElementById('moaModal').classList.add('hidden');
}
function showAdminLogin() {
  document.getElementById('adminLoginModal').classList.remove('hidden');
}
function closeAdminLogin() {
  document.getElementById('adminLoginModal').classList.add('hidden');
}
function showBackgroundSettings() {
  document.getElementById('backgroundModal').classList.remove('hidden');
}
function closeBackgroundSettings() {
  document.getElementById('backgroundModal').classList.add('hidden');
}

// ======== ADMIN LOGIN ========
function handleAdminLogin(event) {
  event.preventDefault();
  const username = document.getElementById('adminUsername').value;
  const password = document.getElementById('adminPassword').value;
  const loginError = document.getElementById('loginError');

  if (username === "admin" && password === "jmb123") {
    loginError.classList.add('hidden');
    closeAdminLogin();

    // Show admin-only sections
    document.querySelectorAll('.admin-portal').forEach(portal => {
      portal.classList.add('active');
    });
    document.getElementById('backgroundSettingsBtn').classList.remove('hidden');
    alert("Welcome, Admin!");
  } else {
    loginError.classList.remove('hidden');
  }
}

// ======== BIRTHDAY RAFFLE FORM ========
function adjustTickets(value) {
  const input = document.getElementById('raffleTickets');
  let count = parseInt(input.value) + value;
  if (count < 1) count = 1;
  if (count > 50) count = 50;
  input.value = count;
  updateTotalAmount();
}

function updateTotalAmount() {
  const total = parseInt(document.getElementById('raffleTickets').value) * 50;
  document.getElementById('totalAmount').textContent = `₱${total}`;
}

function submitBirthdayRaffle(event) {
  event.preventDefault();
  alert("🎉 Thank you for joining the Birthday Raffle! We’ll contact you soon.");
  closeBirthdayRaffleModal();
}

// ======== MOA SUBMISSION ========
function submitMOA(event) {
  event.preventDefault();
  alert("✅ MOA Partnership Application submitted successfully!");
  closeMOAModal();
}

// ======== BACKGROUND SETTINGS ========
function applyBackground() {
  const url = document.getElementById('backgroundUrl').value;
  const opacity = document.getElementById('backgroundOpacity').value;
  const size = document.getElementById('backgroundSize').value;
  const position = document.getElementById('backgroundPosition').value;

  document.body.style.backgroundImage = url ? `url(${url})` : '';
  document.body.style.backgroundSize = size;
  document.body.style.backgroundPosition = position;
  document.body.style.opacity = opacity / 100;
}
function resetBackground() {
  document.body.removeAttribute('style');
  document.getElementById('backgroundUrl').value = '';
  document.getElementById('backgroundOpacity').value = 20;
  document.getElementById('opacityValue').textContent = '20%';
}

// ======== ADMIN VIEW TOGGLE ========
function toggleAdminView(id) {
  document.querySelectorAll('.admin-view').forEach(v => v.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}
function hideAdminPortal(section) {
  document.getElementById(`${section}Admin`).classList.remove('active');
}

// ======== SEARCH BAR ========
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const results = document.getElementById('searchResults');
    if (!query) {
      results.classList.add('hidden');
      return;
    }
    const sections = ['home', 'about', 'history', 'founder', 'gallery', 'news', 'partner', 'partners', 'contact'];
    const matches = sections.filter(s => s.includes(query));
    results.innerHTML = matches
      .map(m => `<div class='p-2 hover:bg-indigo-50 cursor-pointer' onclick="showSection('${m}'); document.getElementById('searchResults').classList.add('hidden')">${m.toUpperCase()}</div>`)
      .join('');
    results.classList.remove('hidden');
  });
}

// ======== ON LOAD ========
document.addEventListener('DOMContentLoaded', () => {
  showSection('home');
  updateCountdown();
});
