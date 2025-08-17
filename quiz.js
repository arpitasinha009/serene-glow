// quiz.js (on form submit)
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const skinType = form.skinType.value;
  const concerns = Array.from(form.querySelectorAll('input[name="concern"]:checked')).map(c => c.value);
  const ageGroup = form.ageGroup.value;

  const resultData = {
    skinType,
    concerns,
    ageGroup,
  };

  localStorage.setItem("sereneResults", JSON.stringify(resultData));
  window.location.href = "result.html";  // Redirect to result page
});
