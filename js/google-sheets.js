// Google Sheets Integration Module
const GoogleSheets = {
    // Configuration - This will need to be set up with your Google Sheets API
    config: {
        scriptUrl: 'https://script.google.com/macros/s/AKfycbxi_wMpAk-mD-iM1bivJElP9ykzqJatEjO95glmqAG5hAl7X4u5rKUjmdNith_4buSPtA/exec', // URL of your Google Apps Script Web App
        apiKey: '', // Optional: API Key if using Sheets API directly
        spreadsheetId: '' // Optional: Spreadsheet ID if using Sheets API directly
    },

    // Initialize configuration from localStorage or environment
    init() {
        const savedConfig = localStorage.getItem('googleSheetsConfig');
        if (savedConfig) {
            this.config = { ...this.config, ...JSON.parse(savedConfig) };
        }
    },

    // Generic method to call Google Apps Script
    async callScript(functionName, data = {}) {
        if (!this.config.scriptUrl) {
            console.warn('Google Sheets Script URL not configured');
            return null;
        }

        try {
            const response = await fetch(this.config.scriptUrl, {
                method: 'POST',
                mode: 'cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: functionName,
                    data: data
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            return result.success ? result.data : null;
        } catch (error) {
            console.error(`Error calling ${functionName}:`, error);
            // Return mock data for development
            return this.getMockData(functionName, data);
        }
    },

    // Mock data for development (remove in production)
    getMockData(functionName, data) {
        console.log(`Using mock data for ${functionName}`);
        
        switch(functionName) {
            case 'getDashboardData':
                return {
                    totalLavadoras: 10,
                    gananciasTotales: 2500000,
                    porCobrar: 500000,
                    solicitudesPendientes: 5
                };
            case 'getLavadoras':
                return [
                    { id: 'L001', nombre: 'Lavadora 1', estado: 'disponible', ultimaMantencion: '2024-01-15' },
                    { id: 'L002', nombre: 'Lavadora 2', estado: 'disponible', ultimaMantencion: '2024-01-10' },
                    { id: 'L003', nombre: 'Lavadora 3', estado: 'en uso', ultimaMantencion: '2024-01-20' }
                ];
            case 'getTarifas':
                return [
                    { id: 'T001', tipo: 'Diaria', precio: 50000, duracion: '24 horas', activa: true },
                    { id: 'T002', tipo: 'Semanal', precio: 300000, duracion: '7 días', activa: true }
                ];
            case 'getUsuarios':
                return [
                    { usuario: 'admin', rol: 'Administrador', email: 'admin@example.com', activo: true },
                    { usuario: 'gestor1', rol: 'Gestor', email: 'gestor1@example.com', activo: true }
                ];
            case 'getSolicitudes':
                return [
                    { id: 'SOL001', cliente: 'Juan Pérez', lavadora: 'L001', fechaHoraEntrega: '2024-01-25 10:00', estado: 'pendiente' },
                    { id: 'SOL002', cliente: 'María García', lavadora: 'L002', fechaHoraEntrega: '2024-01-25 14:00', estado: 'confirmada' }
                ];
            case 'getReportesFinancieros':
                return {
                    gananciasTotales: 2500000,
                    porCobrar: 500000,
                    saldosNequi: 800000,
                    saldosEfectivo: 1200000,
                    gastos: 300000
                };
            case 'getDisponibilidad':
                return {
                    totalLavadoras: 10,
                    '08:00': { disponibles: 8, total: 10 },
                    '09:00': { disponibles: 7, total: 10 },
                    '10:00': { disponibles: 6, total: 10 },
                    '14:00': { disponibles: 5, total: 10 }
                };
            default:
                return null;
        }
    },

    // Admin Methods
    async getDashboardData() {
        return this.callScript('getDashboardData');
    },

    async getLavadoras() {
        return this.callScript('getLavadoras');
    },

    async createLavadora(data) {
        return this.callScript('createLavadora', data);
    },

    async updateLavadora(id, data) {
        return this.callScript('updateLavadora', { id, ...data });
    },

    async getTarifas() {
        return this.callScript('getTarifas');
    },

    async createTarifa(data) {
        return this.callScript('createTarifa', data);
    },

    async updateTarifa(id, data) {
        return this.callScript('updateTarifa', { id, ...data });
    },

    async getUsuarios() {
        return this.callScript('getUsuarios');
    },

    async createUsuario(data) {
        return this.callScript('createUsuario', data);
    },

    async updateUsuario(username, data) {
        return this.callScript('updateUsuario', { username, ...data });
    },

    async getSolicitudes() {
        return this.callScript('getSolicitudes');
    },

    async getReportesFinancieros(periodo = 'mes') {
        return this.callScript('getReportesFinancieros', { periodo });
    },

    // Gestor Methods
    async getGestorDashboard() {
        return this.callScript('getGestorDashboard');
    },

    async createSolicitud(data) {
        return this.callScript('createSolicitud', data);
    },

    async getDisponibilidad(fecha) {
        return this.callScript('getDisponibilidad', { fecha });
    },

    // Transportador Methods
    async getTransportadorDashboard() {
        return this.callScript('getTransportadorDashboard');
    },

    async getRecogidasPendientes() {
        return this.callScript('getRecogidasPendientes');
    },

    async confirmarRecogida(solicitudId) {
        return this.callScript('confirmarRecogida', { solicitudId });
    },

    async getEntregasPendientes() {
        return this.callScript('getEntregasPendientes');
    },

    async confirmarEntrega(solicitudId) {
        return this.callScript('confirmarEntrega', { solicitudId });
    },

    async getSolicitudesParaPago() {
        return this.callScript('getSolicitudesParaPago');
    },

    async reportarPago(data) {
        return this.callScript('reportarPago', data);
    },

    async getPagos() {
        return this.callScript('getPagos');
    }
};

// Initialize Google Sheets module
GoogleSheets.init();
