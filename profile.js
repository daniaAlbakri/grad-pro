function showContent(account) {
    // Hide all content sections
    var contents = document.querySelectorAll('.content');
    contents.forEach(function(content) {
        content.classList.remove('active');
    });
   

    // Show the selected section's content
    document.getElementById(account).classList.add('active');

    // Highlight the active link in the sidebar
    var links = document.querySelectorAll('.sidebar a');
    links.forEach(function(link) {
        link.classList.remove('active');
    });

    Event.target.classList.add('active');
}

