window.addEventListener("scroll", () => {
  const nav = document.querySelector(".glass-nav");
  if (window.scrollY > 50) {
    nav.style.padding = "10px 30px";
    nav.style.background = "rgba(15, 23, 42, 0.8)";
  } else {
    nav.style.padding = "15px 30px";
    nav.style.background = "rgba(255, 255, 255, 0.05)";
  }
});