// Small portfolio enhancements
document.addEventListener("DOMContentLoaded", () => {
  // Keep external project and social links safe when opened in a new tab.
  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
  });

  // Keep the copyright year current.
  const footer = document.querySelector("footer");
  if (footer) {
    footer.textContent = footer.textContent.replace(/©\s*\d{4}/, `© ${new Date().getFullYear()}`);
  }
});
