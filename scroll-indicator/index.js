const progress = document.getElementById("progressBar");
const badge = document.getElementById("badge");

window.addEventListener("scroll", onUpdateProgress);

function onUpdateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = Math.round((scrollTop / docHeight) * 100);

  progress.style.width = `${scrollPercent}%`;
  badge.textContent = `${Math.round(scrollPercent)}% read`;
}
