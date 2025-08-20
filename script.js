// Function to compare texts and highlight differences
function compareTexts() {
  const text1 = document.getElementById("text1").value;
  const text2 = document.getElementById("text2").value;

  const text1Comparison = document.getElementById("result1");
  const text2Comparison = document.getElementById("result2");

  // Normalize texts before comparison
  const words1 = normalizeText(text1).split(" ");
  const words2 = normalizeText(text2).split(" ");

  const lcsMatrix = buildLCSMatrix(words1, words2);
  const differences = getDifferences(words1, words2, lcsMatrix);

  let comparison1 = "";
  let comparison2 = "";

  // Loop through the differences and construct the comparison result
  differences.forEach((diff) => {
    if (diff.type === "common") {
      comparison1 += `<span class="similar">${diff.word1}</span> `;
      comparison2 += `<span class="similar">${diff.word2}</span> `;
    } else {
      comparison1 += `<span class="different">${diff.word1}</span> `;
      comparison2 += `<span class="different">${diff.word2}</span> `;
    }
  });

  // Set the comparison results in the respective divs
  text1Comparison.innerHTML = comparison1.trim();
  text2Comparison.innerHTML = comparison2.trim();
}

// Function to normalize the text: removes extra spaces, punctuation (like colons), formats times, etc.
function normalizeText(text) {
  return text
    .replace(/:/g, "") // Remove all colons
    .replace(/\s+/g, " ") // Replace multiple spaces or newlines with a single space
    .replace(/\s?([.,;!?])/g, "$1") // Remove spaces before other punctuation
    .replace(/(\d+)\s?(am|pm)/gi, "$1$2") // Remove spaces between numbers and am/pm
    .trim()
    .toLowerCase(); // Convert to lowercase for case-insensitive comparison
}

// Function to build the LCS matrix for finding the longest common subsequence
function buildLCSMatrix(words1, words2) {
  const m = words1.length;
  const n = words2.length;
  const matrix = Array(m + 1)
    .fill(null)
    .map(() => Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (words1[i - 1] === words2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1] + 1;
      } else {
        matrix[i][j] = Math.max(matrix[i - 1][j], matrix[i][j - 1]);
      }
    }
  }
  return matrix;
}

// Function to get the differences between two texts based on the LCS matrix
function getDifferences(words1, words2, matrix) {
  const differences = [];
  let i = words1.length;
  let j = words2.length;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && words1[i - 1] === words2[j - 1]) {
      differences.unshift({
        type: "common",
        word1: words1[i - 1],
        word2: words2[j - 1],
      });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || matrix[i][j - 1] >= matrix[i - 1][j])) {
      differences.unshift({
        type: "different",
        word1: "",
        word2: words2[j - 1],
      });
      j--;
    } else if (i > 0 && (j === 0 || matrix[i][j - 1] < matrix[i - 1][j])) {
      differences.unshift({
        type: "different",
        word1: words1[i - 1],
        word2: "",
      });
      i--;
    }
  }
  return differences;
}

// Function to clear both text areas and result boxes
function clearTexts() {
  document.getElementById("text1").value = "";
  document.getElementById("text2").value = "";
  document.getElementById("result1").innerHTML = "";
  document.getElementById("result2").innerHTML = "";
}

// Attach event listeners to the buttons
document.getElementById("compareBtn").addEventListener("click", compareTexts);
document.getElementById("clearBtn").addEventListener("click", clearTexts);
