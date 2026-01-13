// Authentication Management
const Auth = {
    currentUser: null,
    currentRole: null,

    init() {
        // Check if user is logged in
        const user = localStorage.getItem('currentUser');
        const role = localStorage.getItem('currentRole');
        
        if (user && role) {
            this.currentUser = user;
            this.currentRole = role;
        }
    },

    login(username, password, role) {
        // Simple authentication (in production, this should be server-side)
        // For demo purposes, we'll use localStorage
        const users = {
            admin: { username: 'admin', password: 'admin123', role: 'admin' },
            gestor: { username: 'gestor', password: 'gestor123', role: 'gestor' },
            transportador: { username: 'transportador', password: 'trans123', role: 'transportador' }
        };

        const user = users[role];
        
        if (user && user.username === username && user.password === password) {
            this.currentUser = username;
            this.currentRole = role;
            localStorage.setItem('currentUser', username);
            localStorage.setItem('currentRole', role);
            return true;
        }
        
        return false;
    },

    logout() {
        this.currentUser = null;
        this.currentRole = null;
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentRole');
        window.location.href = 'index.html';
    },

    isAuthenticated() {
        return this.currentUser !== null && this.currentRole !== null;
    },

    getCurrentUser() {
        return this.currentUser;
    },

    getCurrentRole() {
        return this.currentRole;
    },

    requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }
};

// Initialize auth on load
Auth.init();
