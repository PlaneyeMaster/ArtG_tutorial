const searchInput = document.querySelector("[data-search]");
const navItems = Array.from(document.querySelectorAll("[data-search-item]"));

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();

    navItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.classList.toggle("hidden", query.length > 0 && !text.includes(query));
    });
  });
}

