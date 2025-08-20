// Get references to the menu links and sections
const dashboardLink = document.getElementById('dashboard-link');
const usersLink = document.getElementById('users-link');
const officeHoursLink = document.getElementById('officeHours-link');
const coursesLink = document.getElementById('courses-link');
const lecturesLink = document.getElementById('lectures-link');

const dashboardSection = document.getElementById('dashboard-section');
const usersSection = document.getElementById('users-section');
const officeHoursSection = document.getElementById('officeHours-section');
const coursesSection = document.getElementById('courses-section');
const lecturesSection = document.getElementById('lectures-section');

// Get references to sidebar links
const sidebarLinks = document.querySelectorAll('.sidebar ul li a');

// Function to switch active sidebar link
function switchActiveLink(clickedLink) {
    sidebarLinks.forEach(link => link.classList.remove('active')); // Remove active from all links
    clickedLink.classList.add('active'); // Add active to the clicked link
}

// Event listeners for sidebar navigation
sidebarLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default anchor behavior
        switchActiveLink(link); // Highlight active link

        // Show corresponding section
        const sectionId = link.id.replace('-link', '-section');
        document.querySelectorAll('section').forEach(section => section.classList.add('hidden-section'));
        document.getElementById(sectionId).classList.remove('hidden-section');
    });
});


// Event listeners for menu links with highlighting
dashboardLink.addEventListener('click', () => switchSection(dashboardSection, dashboardLink));
usersLink.addEventListener('click', () => switchSection(usersSection, usersLink));
officeHoursLink.addEventListener('click', () => switchSection(officeHoursSection, officeHoursLink));
coursesLink.addEventListener('click', () => switchSection(coursesSection, coursesLink));
lecturesLink.addEventListener('click', () => switchSection(lecturesSection, lecturesLink));



// Sample user data for "Manage Users" section
const users = [
    { id: 1, name: "instructor Name", role: "instructor", email: "instructor@example.com" },
    { id: 2, name: "Student Name", role: "Student", email: "student@example.com" }
];

// Populate user table
const usersTableBody = document.getElementById('users-table-body');
function populateUserTable() {
    usersTableBody.innerHTML = ''; // Clear existing rows
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.role}</td>
            <td>${user.email}</td>
            <td> <button>Edit</button>
          <button>Delete</button></td>
        `;
        usersTableBody.appendChild(row);
    });
}
// office hours management section
document.addEventListener('DOMContentLoaded', () => {
    const instructorNameInput = document.getElementById('instructor-name');
    const daySelectContainer = document.getElementById('day-select-container');
    const weekdaySelect = document.getElementById('weekday-select');
    const officeHoursContainer = document.getElementById('office-hours-container');
    const hoursTableBody = document.getElementById('hours-table-body');
    const saveButton = document.getElementById('save-hours-btn');
    
    const officeHoursData = {
        Sunday: [{ time: "8:00 - 9:00", status: "Lecture" }, { time: "9:00 - 10:00", status: "Break" }],
        Monday: [{ time: "8:00 - 9:00", status: "Lecture" }, { time: "9:00 - 10:00", status: "Break" }],
        Tuesday: [{ time: "8:00 - 9:00", status: "Lecture" }, { time: "9:00 - 10:00", status: "Break" }],
        Wednesday: [{ time: "8:00 - 9:00", status: "Lecture" }, { time: "9:00 - 10:00", status: "Break" }],
        Thursday: [{ time: "8:00 - 9:00", status: "Lecture" }, { time: "9:00 - 10:00", status: "Break" }]
    };

    

    // Step 2: Render Office Hours on Day Selection
    weekdaySelect.addEventListener('change', () => {
        const selectedDay = weekdaySelect.value;
        if (selectedDay) {
            officeHoursContainer.classList.remove('hidden');
            renderOfficeHours(selectedDay);
        } else {
            officeHoursContainer.classList.add('hidden');
        }
    });

    // Render Office Hours Table
    function renderOfficeHours(day) {
        hoursTableBody.innerHTML = ""; // Clear existing rows

        officeHoursData[day].forEach((slot, index) => {
            const row = document.createElement('tr');

            const timeCell = document.createElement('td');
            timeCell.textContent = slot.time;
            row.appendChild(timeCell);

            const statusCell = document.createElement('td');
            const select = document.createElement('select');
            select.innerHTML = `
                <option value="Lecture" ${slot.status === "Lecture" ? "selected" : ""}>Lecture</option>
                <option value="Break" ${slot.status === "Break" ? "selected" : ""}>Break</option>
            `;
            select.dataset.index = index;
            statusCell.appendChild(select);
            row.appendChild(statusCell);

            hoursTableBody.appendChild(row);
        });
    }

    // Save Button Logic
    saveButton.addEventListener('click', () => {
        const selectedDay = weekdaySelect.value;
        const rows = hoursTableBody.querySelectorAll("tr");

        rows.forEach((row, index) => {
            const select = row.querySelector("select");
            officeHoursData[selectedDay][index].status = select.value;
        });

        alert(`Office hours for ${selectedDay} updated successfully for ${instructorNameInput.value}!`);
        console.log(officeHoursData); // Check updated data in console
    });
});

// Initially populate the user table
populateUserTable();

// Modal Elements
const addUserBtn = document.getElementById('add-user-btn');
const addUserModal = document.getElementById('add-user-modal');
const saveUserBtn = document.getElementById('save-user-btn');
const cancelUserBtn = document.getElementById('cancel-user-btn');

// Form Fields
const userNameInput = document.getElementById('user-name');
const userRoleInput = document.getElementById('user-role');
const userEmailInput = document.getElementById('user-email');
const userPasswordInput = document.getElementById('user-password');
const userMajorInput = document.getElementById('user-major');
const userDepartmentInput = document.getElementById('user-department');
const userCollegeInput = document.getElementById('user-college');

// Role-Specific Fields
const studentFields = document.getElementById('student-fields');
const instructorFields = document.getElementById('instructor-fields');

// Show Modal
addUserBtn.addEventListener('click', () => {
    addUserModal.classList.remove('hidden-section');
});

// Hide Modal
cancelUserBtn.addEventListener('click', () => {
    addUserModal.classList.add('hidden-section');
    clearFormFields();
});

// Role Change Event
userRoleInput.addEventListener('change', () => {
    const role = userRoleInput.value;
    if (role === 'Student') {
        studentFields.classList.remove('hidden-section');
        instructorFields.classList.add('hidden-section');
    } else if (role === 'Instructor') {
        instructorFields.classList.remove('hidden-section');
        studentFields.classList.add('hidden-section');
    }
});

// Save New User
saveUserBtn.addEventListener('click', () => {
    const name = userNameInput.value.trim();
    const role = userRoleInput.value;
    const email = userEmailInput.value.trim();
    const password = userPasswordInput.value.trim();

    if (name && role && email && password) {
        let newUser = {
            id: users.length + 1,
            name,
            role,
            email,
            password
        };

        if (role === 'Student') {
            newUser.major = userMajorInput.value.trim();
        } else if (role === 'Instructor') {
            newUser.department = userDepartmentInput.value.trim();
            newUser.college = userCollegeInput.value.trim();
            newUser.major = document.getElementById('instructor-major').value.trim();
        }

        users.push(newUser);
        populateUserTable();
        addUserModal.classList.add('hidden-section');
        clearFormFields();
    } else {
        alert('Please fill out all required fields.');
    }
});

// Clear Form Fields
function clearFormFields() {
    userNameInput.value = '';
    userRoleInput.value = 'Instructor';
    userEmailInput.value = '';
    userPasswordInput.value = '';
    userMajorInput.value = '';
    userDepartmentInput.value = '';
    userCollegeInput.value = '';
    document.getElementById('instructor-major').value = '';
    studentFields.classList.add('hidden-section');
    instructorFields.classList.add('hidden-section');
}


document.addEventListener('DOMContentLoaded', () => {
    const addCourseBtn = document.getElementById('add-course-btn');
    const courseForm = document.getElementById('course-form');
    const saveCourseBtn = document.getElementById('save-course-btn');
    const courseTableBody = document.querySelector('#course-table tbody');
  
    // Show/Hide Course Form
    addCourseBtn.addEventListener('click', () => {
      courseForm.classList.toggle('hidden');
    });
  
    // Save Course Details
    saveCourseBtn.addEventListener('click', () => {
        const lectureId = document.getElementById('lecture-id').value;
      const courseName = document.getElementById('course-name').value;
      const instructor = document.getElementById('instructor').value;
      const location = document.getElementById('location').value;
      const college = document.getElementById('college').value;
  
      if (courseName && instructor && location && lectureId && college) {
        const newRow = `
          <tr>
          <td>${lectureId}</td>
            <td>${courseName}</td>
            <td>${instructor}</td>
            <td>${location}</td>
            <td>${college}</td>
          </tr>
        `;
        courseTableBody.insertAdjacentHTML('beforeend', newRow);
  
        // Clear Form Fields
        document.getElementById('course-form-fields').reset();
        courseForm.classList.add('hidden');
      } else {
        alert('Please fill in all fields.');
      }
    });
  });

//  Manage Course Section
document.addEventListener('DOMContentLoaded', () => {
    const addLectureBtn = document.getElementById('add-lecture-btn');
    const lectureForm = document.getElementById('lecture-form');
    const saveLectureBtn = document.getElementById('save-lecture-btn');
    const lectureTableBody = document.querySelector('#lecture-table tbody');
  
    // Show/Hide Lecture Form
    addLectureBtn.addEventListener('click', () => {
        lectureForm.classList.toggle('hidden');
    });
  
    // Save Course Name
    saveLectureBtn.addEventListener('click', () => {
        const courseName = document.getElementById('lecture-course-name').value;
  
        if (courseName) {
            const newRow = `
                <tr>
                    <td>${courseName}</td>
                </tr>
            `;
            lectureTableBody.insertAdjacentHTML('beforeend', newRow);
  
            // Clear Form Field
            document.getElementById('lecture-form-fields').reset();
            lectureForm.classList.add('hidden');
        } else {
            alert('Please enter a course name.');
        }
    });
  });
  
  
// newwww
document.addEventListener('DOMContentLoaded', () => {
    const addCourseBtn = document.getElementById('add-btn');
    const courseForm = document.getElementById('form');
    const saveCourseBtn = document.getElementById('save-btn');
    const courseTableBody = document.querySelector('#table tbody');
    let courseId = 1; // To keep track of Course IDs

    // Show/Hide Course Form
    addCourseBtn.addEventListener('click', () => {
        courseForm.classList.toggle('hidden');
    });

    // Save Course Details
    saveCourseBtn.addEventListener('click', () => {
        const courseName = document.getElementById('name').value;

        if (courseName) {
            // Create a new row for the course
            const newRow = `
                <tr>
                    <td>${courseId}</td>
                    <td>${courseName}</td>
                    <td>
                        <button class="update-btn">Update</button>
                        <button class="delete-btn">Delete</button>
                    </td>
                </tr>
            `;

            // Insert the new row into the table
            courseTableBody.insertAdjacentHTML('beforeend', newRow);

            // Increment Course ID
            courseId++;

            // Clear the form and hide it
            document.getElementById('form-fields').reset();
            courseForm.classList.add('hidden');
        } else {
            alert('Please enter a course name.');
        }
    });

    // Event Delegation for Update and Delete Buttons
    courseTableBody.addEventListener('click', (event) => {
        if (event.target.classList.contains('delete-btn')) {
            // Delete the row when Delete button is clicked
            event.target.closest('tr').remove();
        }

        if (event.target.classList.contains('update-btn')) {
            // Update the course name when Update button is clicked
            const row = event.target.closest('tr');
            const courseNameCell = row.querySelector('td:nth-child(2)');
            const newCourseName = prompt('Enter new course name:', courseNameCell.textContent);
            
            if (newCourseName) {
                courseNameCell.textContent = newCourseName;
            }
        }
    });
});
