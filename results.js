// results.js
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("resultsContainer");
  const data = JSON.parse(localStorage.getItem("sereneResults"));

  if (!data) {
    container.innerHTML = "<p>No quiz results found. Please take the quiz first.</p>";
    return;
  }

  const { skinType, concerns, ageGroup } = data;

  container.innerHTML = `
    <h2>Hi there! Here's your recommended routine:</h2>
    <p><strong>Skin Type:</strong> ${skinType}</p>
    <p><strong>Concerns:</strong> ${concerns.join(", ")}</p>
    <p><strong>Age Group:</strong> ${ageGroup}</p>
    <h3>Recommended Routine:</h3>
    <ul>
      <li>Cleanser: Gentle cleanser for ${skinType} skin</li>
      <li>Moisturizer: Hydrating formula for ${concerns.join(", ")}</li>
      <li>Sunscreen: SPF 50 for all-day protection</li>
    </ul>
  `;
});
