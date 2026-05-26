const header = document.querySelector(".site-header");

const setHeaderDepth = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

window.addEventListener("scroll", setHeaderDepth, { passive: true });
setHeaderDepth();
