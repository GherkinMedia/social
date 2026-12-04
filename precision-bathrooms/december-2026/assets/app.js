document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") location.href = "index.html";
  if (e.key === "ArrowLeft" && NAV.prev) location.href = NAV.prev;
  if (e.key === "ArrowRight" && NAV.next) location.href = NAV.next;
});