// Select sidebar links
const coursesLink = document.getElementById('myCourses-link');
const officehoursLink = document.getElementById('officehours-link');
const editOfficehoursLink = document.getElementById('editOfficehours-link');
const reservationsLink = document.getElementById('reservations-link');

// Select sections
const myCoursesSection = document.getElementById('myCourses');
const officehoursSection = document.getElementById('officehours');
const editOfficehoursSection = document.getElementById('editOfficehours');
const reservationsSection = document.getElementById('reservations');

// Select all sidebar links and sections
const sidebarLinks = document.querySelectorAll('.sidebar ul li a');
const sections = document.querySelectorAll('section');

// Function to switch active section and highlight the clicked link
function switchSection(sectionToShow, activeLink) {
    // Hide all sections
    sections.forEach(section => section.classList.add('hidden-section'));
    sectionToShow.classList.remove('hidden-section');

    // Remove active class from all links
    sidebarLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// Event listeners for menu links
coursesLink.addEventListener('click', () => switchSection(myCoursesSection, coursesLink));
officehoursLink.addEventListener('click', () => switchSection(officehoursSection, officehoursLink));
editOfficehoursLink.addEventListener('click', () => switchSection(editOfficehoursSection, editOfficehoursLink));
reservationsLink.addEventListener('click', () => switchSection(reservationsSection, reservationsLink));

// edit office hours
document.addEventListener("DOMContentLoaded", () => {
    const weekdaySelect = document.getElementById("weekday-select");
    const officeHoursContainer = document.getElementById("office-hours-container");
    const selectedDayTitle = document.getElementById("selected-day-title");
    const hoursTableBody = document.getElementById("hours-table-body");
    const saveButton = document.getElementById("save-hours-btn");

    // Sample office hours data (replace with server data later)
    const officeHoursData = {
        "Sunday": [{ time: "08:00 - 09:00", status: "Lecture" }, { time: "09:00 - 10:00", status: "Break" }],
        "Monday": [{ time: "08:00 - 09:00", status: "Lecture" }, { time: "09:00 - 10:00", status: "Break" }],
        "Tuesday": [{ time: "08:00 - 09:00", status: "Lecture" }, { time: "09:00 - 10:00", status: "Break" }],
        "Wednesday": [{ time: "08:00 - 09:00", status: "Lecture" }, { time: "09:00 - 10:00", status: "Break" }],
        "Thursday": [{ time: "08:00 - 09:00", status: "Lecture" }, { time: "09:00 - 10:00", status: "Break" }]
    };

    // Event listener for day selection
    weekdaySelect.addEventListener("change", () => {
        const selectedDay = weekdaySelect.value;
        if (selectedDay) {
            officeHoursContainer.classList.remove("hidden");
            selectedDayTitle.textContent = `Office Hours for ${selectedDay}`;
            renderOfficeHours(selectedDay);
        } else {
            officeHoursContainer.classList.add("hidden");
        }
    });

    // Render office hours for selected day
    function renderOfficeHours(day) {
        hoursTableBody.innerHTML = ""; // Clear existing rows

        officeHoursData[day].forEach((slot, index) => {
            const row = document.createElement("tr");

            const timeCell = document.createElement("td");
            timeCell.textContent = slot.time;
            row.appendChild(timeCell);

            const statusCell = document.createElement("td");
            const select = document.createElement("select");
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

    // Save button logic
    saveButton.addEventListener("click", () => {
        const selectedDay = weekdaySelect.value;
        const rows = hoursTableBody.querySelectorAll("tr");

        rows.forEach((row, index) => {
            const select = row.querySelector("select");
            officeHoursData[selectedDay][index].status = select.value;
        });

        alert("Office hours updated successfully!");
        console.log(officeHoursData); // Check updated data in console
    });
});
// office hours section
   const schedule = [
            { time: "8:00 - 9:00", type: "lecture" },
            { time: "9:00 - 10:00", type: "break" },
            { time: "10:00 - 11:00", type: "break" },
            { time: "11:00 - 12:00", type: "lecture" },
            // { time: "12:00 - 13:00", type: "break" },edit office hours
            { time: "13:00 - 14:00", type: "lecture" }
           
        ];

        // Target table body
        const tableBody = document.getElementById('schedule-body');

        // Generate rows for the schedule
        schedule.forEach(slot => {
            const row = document.createElement('tr');
            
            // Time column
            const timeCell = document.createElement('td');
            timeCell.textContent = slot.time;
            row.appendChild(timeCell);

            // Sunday, Tuesday, Thursday columns
            ["Sunday", "Tuesday","Monday","Wednesday", "Thursday"].forEach(day => {
                const dayCell = document.createElement('td');
                if (slot.type === "lecture") {
                    dayCell.textContent = "Lecture";
                    dayCell.classList.add('lecture');
                } else  if (slot.type === "break") {
                    dayCell.textContent = "Break";
                    dayCell.classList.add('break');
                } 
                row.appendChild(dayCell);
            });

            // Append row to the table
            tableBody.appendChild(row);
        });