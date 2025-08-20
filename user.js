const coursesLink=document.getElementById('myCourses-link');
const toolsLink=document.getElementById('tools-link');
const reservationsLink=document.getElementById('reservations-link');
const companiesLink=document.getElementById('companies-link');

const myCoursesSection=document.getElementById('myCourses');
const toolsSection=document.getElementById('tools');
const reservationsSection=document.getElementById('reservations');
const companiesSection=document.getElementById('companies');


// Function to switch active section
function switchSection(section) {
    document.querySelectorAll('section').forEach(sec => sec.classList.add('hidden-section'));
    section.classList.remove('hidden-section');
}

// Event listeners for menu links
coursesLink.addEventListener('click', () => switchSection(myCoursesSection));
toolsLink.addEventListener('click', () => switchSection(toolsSection));
reservationsLink.addEventListener('click', () => switchSection(reservationsSection));
companiesLink.addEventListener('click', () => switchSection(companiesSection));


const sidebarLinks = document.querySelectorAll('.sidebar ul li a');

// Function to switch active section and highlight the clicked link
function switchSection(section, link) {
    // Hide all sections
    document.querySelectorAll('section').forEach(sec => sec.classList.add('hidden-section'));
    section.classList.remove('hidden-section');

    // Remove active class from all sidebar links
    sidebarLinks.forEach(link => link.classList.remove('active'));
// Add active class to the clicked link
    link.classList.add('active');
}

    
// Event listeners for sidebar links
coursesLink.addEventListener('click', () => switchSection(myCoursesSection, coursesLink));
toolsLink.addEventListener('click', () => switchSection(toolsSection, toolsLink));
reservationsLink.addEventListener('click', () => switchSection(reservationsSection, reservationsLink));
companiesLink.addEventListener('click', () => switchSection(companiesSection, companiesLink));
// notes
document.querySelectorAll('.note-btn').forEach(button => {
    button.addEventListener('click', function() {
      // Find the next sibling element (textarea) and toggle visibility
      const textarea = this.nextElementSibling;
      textarea.style.display = (textarea.style.display === 'none' || textarea.style.display === '') ? 'block' : 'none';
      // Set focus to the textarea if shown
      if (textarea.style.display === 'block') {
        textarea.focus();
      }
    });
  });
   // JavaScript for switching tables
   const facultyButtons = document.getElementById('faculty-buttons');
   const mainTitle = document.getElementById('main-title');
   const backButton = document.getElementById('back-btn');

   document.querySelectorAll( '.faculty-btn').forEach(button => {
    button.addEventListener('click', () => {
      // Hide all tables
      document.querySelectorAll('.training-table').forEach(table => table.style.display = 'none');
      // Show the selected table
      const facultyId = button.getAttribute('data-faculty');
      document.getElementById(facultyId).style.display = 'table';
      // Hide faculty buttons
      facultyButtons.style.display = 'none';
      mainTitle.style.display = 'none';
      // Show back button
      backButton.style.display = 'inline-block';
    });
  });
   // Back button functionality
   backButton.addEventListener('click', () => {
    // Hide all tables
    document.querySelectorAll('.training-table').forEach(table => table.style.display = 'none');
    // Show faculty buttons
    facultyButtons.style.display = 'block';
    mainTitle.style.display = 'block';
    // Hide back button
    backButton.style.display = 'none';
  });