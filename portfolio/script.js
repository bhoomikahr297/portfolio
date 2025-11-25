// Dark Mode Toggle
const toggle = document.getElementById('darkModeToggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Skills animation (set width)
document.querySelectorAll('.progress').forEach((bar) => {
  const width = bar.style.width;
  bar.style.setProperty('--w', width);
});