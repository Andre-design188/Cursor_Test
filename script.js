const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const copyBtn = document.getElementById("copyEmailBtn");
const hintEl = document.getElementById("copyHint");

function setHint(text) {
  if (!hintEl) return;
  hintEl.textContent = text;
}

copyBtn?.addEventListener("click", async () => {
  const email = "hello@example.com";
  try {
    await navigator.clipboard.writeText(email);
    setHint("已复制到剪贴板");
  } catch {
    setHint("复制失败：你的浏览器可能禁止剪贴板权限");
  }
});

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", href);
  });
});
