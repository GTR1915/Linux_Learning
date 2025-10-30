// Initialize sidebar functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile detection
    const isMobile = window.innerWidth < 768;
    
    // Toggle sidebar
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            // Toggle sidebar state
            document.body.classList.toggle('sidebar-collapsed');
            // Toggle active class for animation
            this.classList.toggle('active');
        });
        
        // Start collapsed on mobile
        if (isMobile) {
            document.body.classList.add('sidebar-collapsed');
        }
    }
    
    // Toggle lesson groups
    const lessonGroups = document.querySelectorAll('.lesson-group-title');
    lessonGroups.forEach(group => {
        group.addEventListener('click', function() {
            this.classList.toggle('collapsed');
            const icon = this.querySelector('.toggle-icon');
            const lessonList = this.nextElementSibling;
            
            if (this.classList.contains('collapsed')) {
                lessonList.classList.add('collapsed');
            } else {
                lessonList.classList.remove('collapsed');
            }
        });
    });
    
    // Set active link
    const currentPage = window.location.pathname.split('/').pop();
    const links = document.querySelectorAll('.lesson-list a');
    links.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});