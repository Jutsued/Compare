function compareTexts() {
  const text1 = document.getElementById("text1").value;
  const text2 = document.getElementById("text2").value;

  const resultElement = document.getElementById("result");

  // Remove leading and trailing whitespace and then compare
  const areEqual = text1.trim() === text2.trim();

  if (areEqual) {
    resultElement.textContent = "The texts are identical.";
    resultElement.style.textDecoration = "underline";
    resultElement.style.color = "#4CAF50";
  } else {
    resultElement.textContent = "The texts are not identical.";
    resultElement.style.textDecoration = "underline";
    resultElement.style.color = "#e11d48";
  }
}

// Attach event listener to the button
document.getElementById("compare-btn").addEventListener("click", compareTexts);
