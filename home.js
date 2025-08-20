

  const text = "Academic Assistant with a clear, User-friendly Interface.To make it easier for students to receive academic support ,and bridge the gap between students and instructors";
  const words = text.split(" "); // Split the sentence into words
  const headline = document.getElementById("headline");
  headline.textContent = ""; // Clear the text initially
  
  let i = 0;
  
  function displayWords() {
    if (i < words.length) {
      headline.textContent += words[i] + " "; // Add one word at a time
      i++;
      setTimeout(displayWords, 300); // Delay for 500ms between each word
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    headline.style.visibility = "visible";
    displayWords();
  });
 

// Get modal, button, and close elements
const modal = document.getElementById("modal");
const readMoreBtn = document.getElementById("readMoreBtn");
const closeBtn = document.getElementById("closeBtn");

// Open the modal when "Read More" is clicked
readMoreBtn.onclick = function() {
    modal.style.display = "flex"; // Show the modal
}

// Close the modal when the close button is clicked
closeBtn.onclick = function() {
    modal.style.display = "none"; // Hide the modal
}

// Close the modal when clicking outside of the modal content
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none"; // Hide the modal
    }
}
  