// Mobile Menu Handler
const MobileMenu = {
    init() {
        const menuToggle = document.getElementById('menuToggle');
        const overlay = document.getElementById('sidebarOverlay');
        
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                this.toggle();
            });
        }
        
        if (overlay) {
            overlay.addEventListener('click', () => {
                this.close();
            });
        }
        
        // Close menu on window resize if > 768px
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.close();
            }
        });
    },
    
    toggle() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        const menuToggle = document.getElementById('menuToggle');
        
        if (sidebar && overlay && menuToggle) {
            const isOpen = sidebar.classList.contains('open');
            
            if (isOpen) {
                this.close();
            } else {
                this.open();
            }
        }
    },
    
    open() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        const menuToggle = document.getElementById('menuToggle');
        
        if (sidebar) sidebar.classList.add('open');
        if (overlay) overlay.classList.add('active');
        if (menuToggle) menuToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
    },
    
    close() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        const menuToggle = document.getElementById('menuToggle');
        
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        if (menuToggle) menuToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// Dashboard initialization
document.addEventListener('DOMContentLoaded', function() {
    Navigation.init();
    MobileMenu.init();
});
