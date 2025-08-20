 // Dynamically generate week days (Sunday to Thursday)
 const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
 const today = new Date();
 const weekDayContainer = document.querySelector('.week-days');
 const timeSlotContainer = document.querySelector('.time-slots');
 const minuteSlotContainer = document.querySelector('.minutes-slots');

 // Function to format time (for AM/PM display)
 function formatTime(hour) {
   const period = hour >= 12 ? 'PM' : 'AM';
   const formattedHour = hour % 12 === 0 ? 12 : hour % 12;
   return `${formattedHour}:00 ${period}`;
 }

 // Function to get the correct date for each day starting from today
 function getNextWeekDates() {
   const dates = [];
   let currentDay = today.getDay();  // Get the current day (0 = Sunday, 1 = Monday, etc.)
   let currentDate = new Date();

   for (let i = 0; i < 5; i++) {
     let dayOffset = (7 + i - currentDay) % 7; // Calculate offset from today to Sunday-Thursday
     let newDate = new Date();
     newDate.setDate(currentDate.getDate() + dayOffset); // Set the date for each day
     dates.push(newDate);
   }
   return dates;
 }

 // Generate week days with correct dates
 const nextWeekDates = getNextWeekDates();

 for (let i = 0; i < 5; i++) {
   let dayDiv = document.createElement('div');
   dayDiv.classList.add('day');
   
   // Calculate the date for each day
   let dayDate = nextWeekDates[i];
   dayDiv.innerHTML = `
     <strong>${weekDays[i]}</strong>
     <p>${dayDate.toLocaleDateString()}</p>
   `;
   weekDayContainer.appendChild(dayDiv);
 }

 // Generate time slots (9:00 AM to 5:00 PM) dynamically
 function showTimeSlots() {
   timeSlotContainer.innerHTML = ''; // Clear previous slots
   for (let hour = 9; hour <= 16; hour++) {
     let timeButton = document.createElement('button');
     timeButton.classList.add('time-slot');
     timeButton.innerText = formatTime(hour);
     timeButton.addEventListener('click', function() {
       // Handle time selection
       timeSlotContainer.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('active'));
       timeButton.classList.add('active');
       showMinuteSlots(hour); // Show 15-minute intervals
     });
     timeSlotContainer.appendChild(timeButton);
   }
   timeSlotContainer.style.display = 'flex'; // Show time slots
 }

 // Generate 15-minute intervals dynamically
 function showMinuteSlots(hour) {
   minuteSlotContainer.innerHTML = ''; // Clear previous slots
   const minutes = ['00', '15', '30', '45'];
   minutes.forEach(min => {
     let minuteButton = document.createElement('button');
     minuteButton.classList.add('minute-slot');
     minuteButton.innerText = `${formatTime(hour).split(':')[0]}:${min} ${formatTime(hour).split(' ')[1]}`;
     minuteButton.addEventListener('click', function() {
       minuteSlotContainer.querySelectorAll('.minute-slot').forEach(slot => slot.classList.remove('active'));
       minuteButton.classList.add('active');
     });
     minuteSlotContainer.appendChild(minuteButton);
   });
   minuteSlotContainer.style.display = 'flex'; // Show minute slots
 }

 // Add event listeners to highlight selected day and show time slots
 const days = document.querySelectorAll('.day');
 days.forEach(day => {
   day.addEventListener('click', function() {
     days.forEach(d => d.classList.remove('active'));
     this.classList.add('active');
     showTimeSlots(); // Show time slots when a day is clicked
     minuteSlotContainer.style.display = 'none'; // Hide minute slots initially
   });
 });