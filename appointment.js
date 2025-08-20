// Define the relationship between Colleges, Departments, and Majors
const data = {
    it: {
        departments: {
            Computer: ["Software Engineering", "Computer Science"],
            networks: ["Network Security", "Information System"]
        }
    },
    business: {
        departments: {
            management: ["Business Management", "Human Resources"],
            accounting: ["Financial Accounting", "Islamic Banks"]
        }
    },
    religion: {
        departments: {
            islamic_studies: ["Quranic Studies", "Islamic History"],
            "Vocal Performance": ["Tajweed", "Quranic Reading"]
        }
    },
    education: {
        departments: {
            pedagogy: ["Childhood Education", "Instructional Design"],
            counseling: ["School Counseling", "Educational Psychology"]
        }
    },
    arts: {
        departments: {
            architecture: ["Islamic Architecture", "Urban Design"],
            fine_arts: ["Graphic Design", "Painting"]
        }
    },
    humanities: {
        departments: {
            literature: ["English Literature", "Arabic Literature"],
            history: ["Ancient History", "Modern History"]
        }
    }
};

// Filter departments based on selected college
function filterDepartments() {
    const collegeSelect = document.getElementById("College");
    const departmentSelect = document.getElementById("Department");
    const majorSelect = document.getElementById("majors");

    // Clear the current options
    departmentSelect.innerHTML = '<option value="" disabled selected>Select a Department</option>';
    majorSelect.innerHTML = '<option value="" disabled selected>Select a Major</option>';

    // Get selected college value
    const selectedCollege = collegeSelect.value;
    
    if (selectedCollege && data[selectedCollege]) {
        const departments = Object.keys(data[selectedCollege].departments);
        
        departments.forEach(department => {
            const option = document.createElement("option");
            option.value = department;
            option.text = department.charAt(0).toUpperCase() + department.slice(1).replace('_', ' ');
            departmentSelect.appendChild(option);
        });
    }
}

// Filter majors based on selected department
function filterMajors() {
    const collegeSelect = document.getElementById("College");
    const departmentSelect = document.getElementById("Department");
    const majorSelect = document.getElementById("majors");

    // Clear current majors
    majorSelect.innerHTML = '<option value="" disabled selected>Select a Major</option>';

    // Get selected college and department
    const selectedCollege = collegeSelect.value;
    const selectedDepartment = departmentSelect.value;

    if (selectedCollege && selectedDepartment && data[selectedCollege].departments[selectedDepartment]) {
        const majors = data[selectedCollege].departments[selectedDepartment];

        majors.forEach(major => {
            const option = document.createElement("option");
            option.value = major;
            option.text = major;
            majorSelect.appendChild(option);
        });
    }
}
