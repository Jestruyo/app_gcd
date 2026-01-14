// Navigation Management
const Navigation = {
    currentPage: 'dashboard',
    
    // Navigation items by role
    navItems: {
        admin: [
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'inventario', label: 'Inventario', icon: '📦' },
            { id: 'tarifas', label: 'Tarifas', icon: '💰' },
            { id: 'usuarios', label: 'Usuarios', icon: '👥' },
            { id: 'solicitudes', label: 'Solicitudes', icon: '📋' },
            { id: 'reportes', label: 'Reportes Financieros', icon: '📈' }
        ],
        gestor: [
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'nueva-solicitud', label: 'Nueva Solicitud', icon: '➕' },
            { id: 'disponibilidad', label: 'Disponibilidad', icon: '📅' }
        ],
        transportador: [
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'recogidas', label: 'Recogidas', icon: '📥' },
            { id: 'entregas', label: 'Entregas', icon: '📤' },
            { id: 'pagos', label: 'Pagos', icon: '💳' }
        ]
    },

    init() {
        if (!Auth.requireAuth()) return;

        const role = Auth.getCurrentRole();
        this.renderSidebar(role);
        this.loadPage('dashboard');
    },

    renderSidebar(role) {
        const sidebarNav = document.getElementById('sidebarNav');
        const userRoleBadge = document.getElementById('userRoleBadge');
        const currentUser = document.getElementById('currentUser');

        // Set role badge
        const roleLabels = {
            admin: 'Administrador',
            gestor: 'Gestor',
            transportador: 'Transportador'
        };
        userRoleBadge.textContent = roleLabels[role];
        userRoleBadge.className = `user-role ${role}`;

        // Set current user
        currentUser.textContent = Auth.getCurrentUser();

        // Render navigation items
        const items = this.navItems[role] || [];
        sidebarNav.innerHTML = items.map(item => `
            <a href="#" class="nav-item" data-page="${item.id}">
                <span>${item.icon}</span> ${item.label}
            </a>
        `).join('');

        // Add event listeners
        sidebarNav.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.getAttribute('data-page');
                this.loadPage(page);
                // Close mobile menu after navigation
                if (window.innerWidth <= 768 && typeof MobileMenu !== 'undefined') {
                    MobileMenu.close();
                }
            });
        });

        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            Auth.logout();
        });
    },

    loadPage(pageId) {
        this.currentPage = pageId;
        
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-page') === pageId) {
                item.classList.add('active');
            }
        });

        // Update page title
        const role = Auth.getCurrentRole();
        const items = this.navItems[role] || [];
        const currentItem = items.find(item => item.id === pageId);
        document.getElementById('pageTitle').textContent = currentItem ? currentItem.label : 'Dashboard';

        // Load page content based on role
        this.loadContent(pageId, role);
    },

    loadContent(pageId, role) {
        const contentArea = document.getElementById('contentArea');
        contentArea.innerHTML = '<div class="loading">Cargando...</div>';

        // Load content based on role and page
        setTimeout(() => {
            if (role === 'admin') {
                Admin.loadPage(pageId, contentArea);
            } else if (role === 'gestor') {
                Gestor.loadPage(pageId, contentArea);
            } else if (role === 'transportador') {
                Transportador.loadPage(pageId, contentArea);
            }
        }, 100);
    }
};
