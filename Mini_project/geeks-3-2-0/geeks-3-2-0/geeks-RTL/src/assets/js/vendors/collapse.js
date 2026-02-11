// Collapse

document.addEventListener("DOMContentLoaded", (event) => {
  const collapseElement = document.getElementById("collapseReview");
  const loadMoreButton = document.getElementById("loadMoreButton");

  collapseElement.addEventListener("shown.bs.collapse", () => {
    loadMoreButton.style.display = "none";
  });
});
