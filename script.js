document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.querySelector(".search-box");
  const searchButton = document.querySelector(".search-button");

  function handleSearch() {
    const query = searchBox?.value.trim();
    if (!query) {
      searchBox?.focus();
      return;
    }
    alert(`Search requested for: ${query}`);
  }

  searchButton?.addEventListener("click", handleSearch);
  searchBox?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      handleSearch();
    }
  });
});
