const ctx = document.getElementById('line-chart').getContext('2d');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb'], // Monthly Labels
      datasets: [{
        label: 'Monthly System Usage',
        data: [120, 150, 180, 250, 300], // Example monthly active user counts
        borderColor: 'rgba(54, 162, 235, 1)', // Line color
        backgroundColor: 'rgba(54, 162, 235, 0.2)', // Fill under line
        borderWidth: 2,
        pointBackgroundColor: 'rgba(54, 162, 235, 1)',
        pointRadius: 5,
        tension: 0.4 // Smooth curve
      }]
    },
    options: {
      responsive: true,
     
    }
  });
  const userschart = document.getElementById('doughnut').getContext('2d');

  new Chart(userschart, {
    type: 'doughnut',
    data: {
      labels: ['Admin', 'Instuctors', 'Students'], 
      datasets: [{

        data: [120, 150, 180, 250, 300], // Example monthly active user counts
        borderColor: 'rgba(54, 162, 235, 1)', // Line color
        backgroundColor: 'rgba(54, 162, 235, 0.2)', // Fill under line
        borderWidth: 2,
        pointBackgroundColor: 'rgba(54, 162, 235, 1)',
        pointRadius: 5,
        tension: 0.4 // Smooth curve
      }]
    },
    options: {
      responsive: true,
     
    }
  });